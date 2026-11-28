# Sandhiya J portfolio

Static site: `index.html`, `style.css`, `script.js`, `content.json` (all your text), `auth.json` (editor login), `images/` and `papers/` (created when you upload).

## Host on GitHub Pages
1. Create a free account at github.com and click **New repository**. Name it `portfolio` (or `<username>.github.io` for the address `https://<username>.github.io`). Keep it **Public**.
2. Click **uploading an existing file**, drag in everything from this folder (including `.nojekyll`), then **Commit changes**.
3. Open **Settings > Pages**. Under **Build and deployment** choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. Wait about a minute. Your site is at `https://<username>.github.io/portfolio/`.

## Editing later
1. Create a token: GitHub **Settings > Developer settings > Personal access tokens > Fine-grained tokens > Generate new token**. Pick only your portfolio repository, set **Contents: Read and write**, and copy the token.
2. Open your live site, scroll to the footer and click **Admin** in the top-right corner (or click the (c) in the footer 5 times).
3. First time: choose a username and a 5-digit password, enter `owner/repo`, branch `main` and paste the token. This writes `auth.json` to your repository.
4. Edit anything, press **Publish to GitHub**. The site updates in about a minute.
5. On another device, log in with the same username and password and paste the token again.

## Forgot the password
On GitHub open `auth.json`, replace its contents with `{}`, commit, then repeat the first-time setup.
