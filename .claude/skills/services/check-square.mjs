// Compares the prices and lengths on the website with what's live in Square.
// Usage: node .claude/skills/services/check-square.mjs
// Reads Square's public booking page, so no login is needed.
import { readFileSync, readdirSync } from 'node:fs';

const settings = readFileSync('content/settings.yaml', 'utf8');
const bookingUrl = settings.match(/^bookingUrl:\s*"?([^"\s]+)/m)?.[1];

const html = await (await fetch(bookingUrl, { headers: { 'user-agent': 'Mozilla/5.0' } })).text();
const widget = html.match(/<meta name="widget" content="([^"]*)"/)?.[1];
if (!widget) {
  console.error(`Couldn't read the services from ${bookingUrl}. Square may have changed its page; check it by hand.`);
  process.exit(1);
}
const decoded = widget.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const data = JSON.parse(decoded);
const square = new Map(data.services.map((s) => [s.id, s]));
const linkFor = (id) =>
  `https://book.squareup.com/appointments/${data.id}/location/${data.unit_token}/services/${id}`;

// "1 hour", "90 minutes", "20–30 minutes" → is `mins` within it?
const lengthMatches = (text, mins) => {
  const unit = /hour|hr/i.test(text) ? 60 : 1;
  const [lo, hi = lo] = (text.match(/\d+(\.\d+)?/g) ?? []).map((n) => n * unit);
  return mins >= lo && mins <= hi;
};
const dollars = (cents) => `$${(cents / 100).toFixed(cents % 100 ? 2 : 0)}`;
const squareLength = (s) => (s.variations?.[0]?.service_time ?? s.time ?? 0) / 60;

const problems = [];
const linked = new Set();
const unlinked = [];

for (const file of readdirSync('content/services').filter((f) => f.endsWith('.md'))) {
  const text = readFileSync(`content/services/${file}`, 'utf8');
  const front = text.split(/^---\s*$/m)[1] ?? '';
  const name = front.match(/^name:\s*"?(.+?)"?\s*$/m)?.[1];
  if (/^hidden:\s*true/m.test(front)) continue;
  const contactOnly = /^booking:\s*contact/m.test(front);
  for (const opt of front.split(/^\s*- length:/m).slice(1)) {
    const length = opt.match(/^\s*"?(.+?)"?\s*$/m)[1];
    const price = opt.match(/price:\s*"?([^"\n]+)/)?.[1].trim();
    const id = opt.match(/link:\s*\S*\/services\/([A-Z0-9]+)/)?.[1];
    const label = `${name}, ${length} (${file})`;
    if (!id) {
      if (!contactOnly) unlinked.push(`${label}: ${price}, no Square link`);
      continue;
    }
    linked.add(id);
    const s = square.get(id);
    if (!s) {
      problems.push(`${label}: its Square link points to a service that is no longer bookable online`);
      continue;
    }
    if (dollars(s.price_cents) !== price) {
      problems.push(`${label}: website says ${price}, Square says ${dollars(s.price_cents)}`);
    }
    if (!lengthMatches(length, squareLength(s))) {
      problems.push(`${label}: website says ${length}, Square says ${squareLength(s)} minutes`);
    }
  }
}

const extra = [...square.values()]
  .filter((s) => !linked.has(s.id))
  .map((s) => `${s.name}, ${squareLength(s)} minutes, ${dollars(s.price_cents)}
    link: ${linkFor(s.id)}`);

console.log(problems.length ? 'DIFFERENCES:\n- ' + problems.join('\n- ') : 'Every linked option matches Square.');
if (unlinked.length) console.log('\nOn the website without a Square link (check by hand):\n- ' + unlinked.join('\n- '));
if (extra.length) console.log('\nIn Square but not linked from the website:\n- ' + extra.join('\n- '));
