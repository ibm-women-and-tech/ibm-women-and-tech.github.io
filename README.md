# IBM Women and Tech — Labs Hub

Landing page for IBM Women and Tech bootcamp sessions, deployed at **https://ibm-women-and-tech.github.io**.

## Quick start

```bash
npm install
npm run dev
```

## Adding a new session

Open `src/data/sessions.ts` and add a new entry to the `sessions` array:

```ts
{
  title: "Session 3 — Your Title",
  description: "Short description shown on the card.",
  url: "https://ibm-women-and-tech.github.io/session-3-repo-name",
  tag: "Topic tag",
},
```

Push to `main` — GitHub Actions will rebuild and redeploy the site automatically.

## Deployment

This site is deployed via GitHub Actions to GitHub Pages.  
Go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions** the first time.
