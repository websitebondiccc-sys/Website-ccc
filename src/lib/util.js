// Adds the site's base path to a link, e.g. "/services/" -> "/my-repo/services/".
export function u(path = '/') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!path || /^(https?:|mailto:|tel:|#)/.test(path)) return path;
  return base + (path.startsWith('/') ? path : '/' + path);
}

// "0401 546 831" -> "tel:+61401546831"
export function tel(phone) {
  const digits = String(phone).replace(/[^\d+]/g, '');
  return 'tel:' + (digits.startsWith('0') ? '+61' + digits.slice(1) : digits);
}

// "Road saw cutting" -> "road-saw-cutting" (used for #links to each service)
export function slug(text) {
  return String(text).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}
