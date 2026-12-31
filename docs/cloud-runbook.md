# Netlify runbook

Install the add-on first: `scripts/use-cloud.sh netlify`. Then follow [the runbook](runbook.md),
which sends you here for the Netlify setup steps.

**You need:** a Netlify account (free tier works to start) and a GitHub repository configured
with `scripts/setup-github.sh`.

## 1. Create a Netlify project (once)
Create a new Netlify project (via the Netlify dashboard, `netlify init`, or the Netlify plugin
in Antigravity). Do **not** commit `.netlify/` (`.netlify/state.json` is gitignored).

If you deploy via `.github/workflows/deploy.yml` (recommended for the staging → test →
human-approval → production pipeline), turn off Netlify's automatic Git CD on `main` so GitHub
Actions controls the gated promotion—otherwise a push to `main` would publish before staging
tests and manual approval finish.

## 2. Connect GitHub Actions to Netlify (once)
Set the site ID variable and personal access token secret on your GitHub repository:

```bash
gh variable set NETLIFY_SITE_ID --body '<your-netlify-site-id>'
gh secret set NETLIFY_AUTH_TOKEN   # paste your Netlify Personal Access Token
```

*(Optional)* If your app exposes an AI agent endpoint tested by `promptfoo`, also set:
```bash
gh variable set AGENT_API_PATH --body '/api/v1/agent'
gh secret set STAGING_TEST_TOKEN
```

## 3. Protect staging & configure runtime environment variables
- Add runtime secrets in **Netlify → Project configuration → Environment variables**, scoped per
  deploy context. Never place secrets in `netlify.toml`:
  - `GEMINI_MODEL` (optional, default `gemini-2.5-flash` via Netlify AI Gateway)
  - `APIFY_TOKEN` (for on-demand LinkedIn & X public-post collection)
  - `APIFY_LINKEDIN_ACTOR_ID` (optional, default `apimaestro~linkedin-profile-posts`)
  - `APIFY_X_ACTOR_ID` (optional, default `apidojo~tweet-scraper`)
- Keep staging URLs (`staging--<site>.netlify.app`) out of search engines and public access by
  enabling **Password Protection for non-production deploys** (or setting project visibility to
  private on Credit-based plans).

## 4. Recovery (fix forward)
A failed Netlify deploy never publishes—the previous live deploy stays active. If a **published**
deploy has a bug, **fix forward**: revert the commit in a pull request so CI, security checks,
and staging tests verify the fix before production promotes.

## 5. Tear down
Delete the Netlify project under **Project configuration → General → Danger zone → Delete
project**, and remove `NETLIFY_AUTH_TOKEN` and `NETLIFY_SITE_ID` from GitHub repository
secrets/variables.
