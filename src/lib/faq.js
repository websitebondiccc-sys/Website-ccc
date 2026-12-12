import faqs from '../data/faqs.json';

// Look up FAQ questions by their id, so each page can reuse the answers on the FAQ page.
export function pickFaqs(ids = []) {
  const all = [];
  for (const group of faqs.groups) {
    for (const item of group.items) all.push(item);
  }
  const picked = [];
  for (const id of ids) {
    const found = all.find((f) => f.id === id);
    if (found) picked.push(found);
  }
  return picked;
}

// FAQPage schema for Google, ChatGPT and Claude.
export function faqSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}
