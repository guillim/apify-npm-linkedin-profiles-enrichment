## n8n Community Node: LinkedIn Profile & Company Enrichment (Apify Actor)

This package is an n8n community node that runs the Apify Actor **“LinkedIn Profile Scraper for cheap lead enrichment ✅”** (Actor: `anchor/linkedin-profile-enrichment`).

Use it to enrich **LinkedIn person or company profile URLs** into structured JSON (headline, followers, experience, company details, etc.) without needing LinkedIn cookies.

### What you get

- **n8n node name**: `Apify LinkedIn Profile Enrichment`
- **Backed by Apify Actor**: `anchor/linkedin-profile-enrichment`
- **Input**: a list of LinkedIn URLs (people and/or companies)
- **Output**: structured JSON items (one per enriched profile/company)

### Requirements

- **Self-hosted n8n** that supports installing community nodes
- **An Apify account** + an Apify API token (or OAuth2 in n8n)

## Install

### Option A (recommended): n8n UI (Community nodes)

1. In n8n, go to **Settings → Community nodes**
2. Click **Install**
3. Enter the npm package name:

```bash
n8n-nodes-linkedin-profile-enrichment
```

4. Restart n8n if prompted

### Option B: npm install (advanced / custom deployments)

Install into the same environment where n8n runs (typically your n8n container / host):

```bash
npm install n8n-nodes-linkedin-profile-enrichment
```

Then restart n8n.

## Configure credentials (Apify)

This node supports two authentication methods:

- **API Key**: Create an Apify token in your Apify account and paste it into n8n credentials.
- **OAuth2**: Use the Apify OAuth2 credential in n8n (if your n8n instance supports it).

In n8n:

1. Create credentials:
   - **Apify API** (API token), or
   - **Apify OAuth2 API**
2. In the node, set **Authentication** to the credential type you configured.

## Use in n8n (quick start)

1. Add the node **Apify LinkedIn Profile Enrichment** to your workflow.
2. In **🔎 Linkedin URLs : Person 🫂 or Company 🏛️**, add one or more items:
   - **url**: LinkedIn profile or company URL
   - (optional) include an **id** in your data source (CSV) to match results back to your database (the Actor supports passing through an external id).
3. Execute the node.

### Example input

Use either a person or company URL:

```json
{
  "startUrls": [
    { "url": "https://www.linkedin.com/in/williamhgates" },
    { "url": "https://www.linkedin.com/company/tesla-motors" }
  ]
}
```

### Example output (shape)

The actor can return **person** and **company** results; fields differ depending on URL type. Expect keys like:

- **Person**: `full_name`, `headline`, `country`, `city`, `follower_count`, `experiences`, `education`, …
- **Company**: `name`, `industry`, `website`, `follower_count`, `company_size`, …

## Notes, limits, and troubleshooting

- **Pricing / limits are enforced by the Actor** and your Apify plan. For example, the free plan may cap how many URLs you can process per run.
- **Runs are executed on Apify**; if a run fails, check the run logs in your Apify console for details.
- If you see “No valid credentials found…”, make sure:
  - You created the matching credential in n8n, and
  - The node’s **Authentication** option matches the credential type you configured.

## Links

- Actor page: `https://apify.com/anchor/linkedin-profile-enrichment`
- Apify ↔︎ n8n integration docs: `https://docs.apify.com/platform/integrations/n8n`

## License

MIT
