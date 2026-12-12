// @ts-check
import { defineConfig } from 'astro/config';
import fs from 'node:fs';

// The site works out its own address:
// - If public/CNAME exists (your own domain), it uses that domain.
// - Otherwise, on GitHub, it uses https://<owner>.github.io/<repo-name>.
// You don't need to edit this file. To switch to customconcretecutting.com.au,
// add the file public/CNAME (see README.md).
const cname = fs.existsSync('./public/CNAME') ? fs.readFileSync('./public/CNAME', 'utf8').trim() : '';
const repo = (process.env.GITHUB_REPOSITORY || '').split('/')[1] || '';
const owner = process.env.GITHUB_REPOSITORY_OWNER || '';

let site = 'http://localhost:4321';
let base = '/';
if (cname) {
  site = `https://${cname}`;
} else if (owner) {
  site = `https://${owner}.github.io`;
  if (repo && !repo.endsWith('.github.io')) base = `/${repo}`;
}

export default defineConfig({ site, base });
