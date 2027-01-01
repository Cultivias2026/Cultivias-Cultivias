// Slanje događaja u dataLayer za mjerenje angažmana (popis događaja: docs/DOGADJAJI.md).
// GTM pamti vrijednosti iz prethodnih događaja, pa svaki događaj ovdje briše parametre koje ne koristi.
// Tako npr. klik na sadržaj ne dobije "content_type" iz ranijeg dijeljenja.
const PARAMETRI = [
  'method', 'content_type', 'item_id', 'share_title', 'calculator_type', 'calculator_title',
  'feedback_value', 'poll_answer', 'toc_heading', 'link_url', 'link_text',
  'video_provider', 'video_title', 'video_url', 'video_percent',
];

export function dlPush(o: Record<string, unknown>) {
  const w = window as any;
  w.dataLayer = w.dataLayer || [];
  const prazno: Record<string, undefined> = {};
  for (const k of PARAMETRI) prazno[k] = undefined;
  w.dataLayer.push({ ...prazno, page_path: location.pathname, ...o });
}
