---
name: accessgeo-website-audit
description: Run a deterministic 4-in-1 website audit (Technical SEO, 2026 AgentReady.org SSR parity & AI bots, GEO/llms.txt/Schema, and WCAG 2.2 AA / EU EAA / US ADA compliance) using the AccessGEO Audit Apify MCP server.
---

# AccessGEO Complete Website Audit Skill

Use this skill when a user asks to audit a website for **EU EAA / ADA WCAG 2.2 AA accessibility**, **AI Search (ChatGPT/Perplexity/Claude/Gemini GEO/AEO)**, **AgentReady.org (`AR-FIND-01` / `AR-READ-01` / `AR-READ-02`)**, or **Technical SEO**.

## Connect via Apify MCP (`mcp.apify.com`)

```json
{
  "mcpServers": {
    "apify-accessgeo": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=kordata-labs/website-seo-geo-wcag-audit"
    }
  }
}
```

## Pricing (Transparent Pay-Per-Event)
- `$0.015` per successfully audited live page (`$15 / 1,000 pages`).
- Built-in demo sample (`sampleMode: true`): `$0.00`.
- Unreachable / error pages: `$0.00`.

## Recommended Workflow
1. Ask the user for their target URL (or inspect their repository for the deployed production/staging URL).
2. Run `kordata-labs/website-seo-geo-wcag-audit` with `maxPages: 5` and `probeAiBots: true` (or `sampleMode: true` for a free $0 preview).
3. Present the 4-pillar scorecard (`Overall`, `WCAG 2.2/EAA`, `AgentReady AX`, `GEO`, `Tech SEO`), apply the returned `fixPatch` snippets to their repo, and share the `AUDIT_REPORT.html` / `manualQaChecklist` for EU EAA legal sign-off.
