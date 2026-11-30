import { getCollection, getEntry, type CollectionKey } from 'astro:content';

export async function getSettings() {
  const entry = await getEntry('settings', 'settings');
  if (!entry) throw new Error('content/settings.yaml is missing.');
  return entry.data;
}

type PageKey = Extract<CollectionKey, `${string}Page`>;

/** Loads the single Markdown file behind a page collection (e.g. home.md). */
export async function getPage<K extends PageKey>(collection: K) {
  const [entry] = await getCollection(collection);
  if (!entry) throw new Error(`The content file for "${collection}" is missing.`);
  return entry;
}

export async function getServices() {
  const all = await getCollection('services', ({ data }) => !data.hidden);
  // Files are shown in name order, so "01-…", "02-…" controls the order.
  return all.sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));
}

/** Prefixes internal links with the site's base path (needed on GitHub Pages). */
export function url(path: string) {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Turns "*word*" in content text into a styled <em>. Everything else is escaped. */
export function accent(text: string) {
  return escapeHtml(text).replace(/\*(.+?)\*/g, '<em class="accent">$1</em>');
}

/** Same text with the stars removed, for page titles and alt text. */
export const plain = (text: string) => text.replace(/\*/g, '');

/** Spread onto Square booking links: `<a href={…} {...newTab}>` so booking opens in a new tab. */
export const newTab = { target: '_blank', rel: 'noopener' } as const;

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;
export const smsHref = (phone: string) => `sms:${phone.replace(/[^\d+]/g, '')}`;
