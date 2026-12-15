# AccessGEO Audit Kit (GitHub Action + n8n Template + AI Agent Skill)

Open-source (MIT) integration kit for **[AccessGEO Complete Website Audit](https://apify.com/kordata-labs/website-seo-geo-wcag-audit)** on Apify Store ($0.015/page Pay-Per-Event; $0 for failed pages & demo runs).

## Included Integrations
1. **GitHub Action (`action.yml`)**: Run WCAG 2.2 AA / EU EAA + 2026 AgentReady.org (`AR-FIND-01`/`AR-READ-01`/`AR-READ-02`) + Technical SEO checks on every Pull Request with Markdown Job Summaries and optional CI gates.
2. **n8n Agency Workflow (`templates/n8n-weekly-site-audit.json`)**: Weekly scheduled site crawl with automatic `sinceLastAudit` regression diff tracking.
3. **Claude Code / Cursor / Codex Skill (`SKILL.md`)**: Drop-in agent skill connecting directly to `mcp.apify.com`.

## GitHub Action Example
```yaml
- name: Run AccessGEO Compliance & AI Search Audit
  uses: GonyLand/accessgeo-audit-kit@v1
  with:
    apify-token: ${{ secrets.APIFY_TOKEN }}
    url: https://your-site.com
    max-pages: 5
    fail-on-critical-legal: true
    fail-on-ar-read-01: true
```
