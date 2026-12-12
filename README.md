# Custom Concrete Cutting website

Built with Astro. Hosted free on GitHub Pages. Cameron edits text and photos through Pages CMS.

## Where things are

| What | Where |
|---|---|
| All the text, photos and lists on the site | `src/data/*.json` |
| Web3Forms key (for the quote form) | `src/data/settings.json` |
| Photos and logos | `public/images/` |
| Page layouts (the design) | `src/pages/*.astro` |
| Header, footer and site-wide styles | `src/layouts/Layout.astro` |
| Quote form, client logos, blue band | `src/components/` |
| What Cameron can edit in Pages CMS | `.pages.yml` |
| Automatic publishing to GitHub Pages | `.github/workflows/deploy.yml` |

## 1. Put it on GitHub

1. Create a new repository on github.com (for example `custom-concrete-cutting`). Set it to Public.
2. Upload everything in this folder (keep the folder structure, including the hidden `.github` folder and `.pages.yml`).
   The easiest way is GitHub Desktop, or in VS Code: Source Control, then Publish to GitHub.
   Uploading through the github.com website can skip the hidden `.github` folder, so check it's there afterwards.
3. In the repository, go to **Settings → Pages**, and under **Build and deployment → Source**, choose **GitHub Actions**.
4. Go to the **Actions** tab. The "Deploy to GitHub Pages" job runs by itself after each change (or press "Run workflow").
5. When it's green, the site is live at `https://<your-username>.github.io/custom-concrete-cutting/`.

## 2. Add the Web3Forms key

Open `src/data/settings.json` and replace `PUT-FORM-CODE-HERE` with Cameron's Web3Forms access key. Commit the change.
After someone sends the form, they land on the site's own thank-you page (`/thanks/`).

## 3. Let Cameron edit (Pages CMS)

1. Go to https://app.pagescms.org and sign in with your GitHub account.
2. Install the Pages CMS GitHub App on this repository when it asks.
3. Open the repository. You'll see: Contact details and footer, Home page, Services, FAQs, Projects, About page, Client logos, Contact page, Eastern Suburbs page.
4. Invite Cameron by email so he can log in and edit.

Every time he saves, GitHub rebuilds the site and it's live again in about a minute.

## 4. Move customconcretecutting.com.au to GitHub (when ready)

1. Create a file `public/CNAME` containing exactly one line: `customconcretecutting.com.au`
   (the site then switches its links to the real domain by itself).
2. In **Settings → Pages → Custom domain**, enter `customconcretecutting.com.au` and save.
3. In Cameron's Wix account: Domains → Manage DNS records. Change the A records and the `www` CNAME to the values in GitHub's
   "Managing a custom domain for your GitHub Pages site" guide. Don't touch the MX records (email).
4. Once it works, tick **Enforce HTTPS**. Only cancel the Wix website plan after the new site is live; keep paying for the domain if it's registered through Wix.

## Working on it on your own PC (optional)

Needs Node.js installed. In a terminal in this folder:

```
npm install
npm run dev
```

Then open http://localhost:4321.
