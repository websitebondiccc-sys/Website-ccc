// sitemap.xml: the list of pages for Google.
import services from '../data/services.json';
export function GET({ site }) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const paths = ['/', '/services/', '/projects/', '/about/', '/faqs/', '/contact/', '/concrete-cutting-eastern-suburbs/'];
  for (const s of services.services) paths.push('/' + s.slug + '/');
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  for (const p of paths) xml += `  <url><loc>${new URL(base + p, site).href}</loc></url>\n`;
  xml += '</urlset>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
