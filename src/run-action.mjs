// @summary: Thin MIT GitHub Action wrapper invoking kordata-labs/website-seo-geo-wcag-audit on Apify (zero proprietary engine code) | last-verified: 2026-12-15
import fs from 'node:fs';

const ACTOR_SLUG = 'kordata-labs~website-seo-geo-wcag-audit';

async function main() {
  const token = process.env['INPUT_APIFY-TOKEN'] || process.env.APIFY_TOKEN;
  const url = process.env.INPUT_URL;
  const maxPages = Number(process.env['INPUT_MAX-PAGES'] || 5);
  const minScore = Number(process.env['INPUT_MIN-OVERALL-SCORE'] || 0);
  const failCritical = /^(1|true)$/i.test(process.env['INPUT_FAIL-ON-CRITICAL-LEGAL'] || '');
  const failArRead = /^(1|true)$/i.test(process.env['INPUT_FAIL-ON-AR-READ-01'] || '');

  if (!token || !url) {
    console.error('Missing required inputs: apify-token and url');
    process.exit(1);
  }

  const runRes = await fetch(`https://api.apify.com/v2/acts/${ACTOR_SLUG}/runs?waitForFinish=300`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
    body: JSON.stringify({ startUrls: [{ url }], maxPages, trackSinceLastAudit: true }),
  });
  if (!runRes.ok) {
    console.error(`Apify API error: HTTP ${runRes.status} ${await runRes.text()}`);
    process.exit(1);
  }
  const runData = (await runRes.json()).data;
  const kvsId = runData.defaultKeyValueStoreId;

  const [summaryRes, mdRes] = await Promise.all([
    fetch(`https://api.apify.com/v2/key-value-stores/${kvsId}/records/SUMMARY`, { headers: { authorization: `Bearer ${token}` } }),
    fetch(`https://api.apify.com/v2/key-value-stores/${kvsId}/records/AUDIT_REPORT.md`, { headers: { authorization: `Bearer ${token}` } }),
  ]);
  const summary = summaryRes.ok ? await summaryRes.json() : {};
  const markdown = mdRes.ok ? await mdRes.text() : 'Audit completed.';
  const htmlReportUrl = `https://api.apify.com/v2/key-value-stores/${kvsId}/records/AUDIT_REPORT.html`;

  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${markdown}\n\n[Open Printable HTML Client Report](${htmlReportUrl})\n`);
  }
  if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(
      process.env.GITHUB_OUTPUT,
      `overall-score=${summary.averageOverallScore ?? 0}\neaa-band=${summary.eaaReadinessBand ?? 'UNKNOWN'}\nreport-url=${htmlReportUrl}\n`
    );
  }

  console.log(`AccessGEO Audit: Score=${summary.averageOverallScore ?? 0}/100, EAA=${summary.eaaReadinessBand}, Critical=${summary.criticalLegalBlockers ?? 0}`);

  if (minScore > 0 && Number(summary.averageOverallScore ?? 0) < minScore) {
    console.error(`CI Gate Failed: score ${summary.averageOverallScore} < min-overall-score ${minScore}`);
    process.exit(1);
  }
  if (failCritical && Number(summary.criticalLegalBlockers ?? 0) > 0) {
    console.error(`CI Gate Failed: ${summary.criticalLegalBlockers} CRITICAL_LEGAL_BLOCKER violation(s) found.`);
    process.exit(1);
  }
  if (failArRead && (summary.topIssues || []).some((i) => i.key === 'AX:AR-READ-01')) {
    console.error('CI Gate Failed: AgentReady.org AR-READ-01 (JS-free SSR parity) failed.');
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err?.message || String(err));
  process.exit(1);
});
