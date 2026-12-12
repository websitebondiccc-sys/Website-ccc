// robots.txt: lets Google and AI search crawlers (ChatGPT, Claude, Perplexity) read the site.
export function GET({ site }) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const bots = ['OAI-SearchBot', 'GPTBot', 'ChatGPT-User', 'Claude-SearchBot', 'ClaudeBot', 'Claude-User', 'PerplexityBot', 'Googlebot', 'Bingbot'];
  let text = '';
  for (const bot of bots) text += `User-agent: ${bot}\nAllow: /\n\n`;
  text += `User-agent: *\nAllow: /\nDisallow: ${base}/thanks/\n\nSitemap: ${new URL(base + '/sitemap.xml', site).href}\n`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain' } });
}
