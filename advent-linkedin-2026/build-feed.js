#!/usr/bin/env node
// Génère feed.xml à partir de posts.js. Usage : node build-feed.js
// Seuls les jours déjà atteints (date Paris) et renseignés sont publiés.
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = __dirname;
const win = {};
vm.runInNewContext(fs.readFileSync(path.join(dir, 'posts.js'), 'utf8'), { window: win });
const cfg = win.ADVENT || {}, posts = win.ADVENT_POSTS || [];
const year = cfg.year || 2026;
const base = (cfg.base || 'https://duval.dev/advent-linkedin-2026/');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const parts = new Intl.DateTimeFormat('en-CA', {timeZone:'Europe/Paris'}).format(new Date()).split('-').map(Number);
const [y, m, d] = parts;
const unlocked = y < year || (y === year && m < 12) ? 0 : (y === year && m === 12) ? Math.min(d, 24) : 24;

const items = posts
  .filter(p => p.day <= unlocked && (p.title || p.text || p.url))
  .sort((a, b) => b.day - a.day)
  .map(p => {
    const page = `${base}#${p.day}`;
    const link = p.url || page;
    const date = new Date(Date.UTC(year, 11, p.day, 7, 0, 0)).toUTCString();
    const desc = [p.text, p.url ? `Post LinkedIn : ${p.url}` : '', `Calendrier : ${page}`].filter(Boolean).join('\n\n');
    return `    <item>
      <title>${esc(`Jour ${p.day}${p.title ? ' : ' + p.title : ''}`)}</title>
      <link>${esc(link)}</link>
      <guid isPermaLink="false">advent-${year}-${p.day}</guid>
      <pubDate>${date}</pubDate>
${(p.tags || []).map(t => `      <category>${esc(String(t).replace(/^#/, ''))}</category>`).join('\n')}${(p.tags || []).length ? '\n' : ''}      <description>${esc(desc)}</description>
    </item>`;
  });

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Calendrier de l'Avent LinkedIn ${year}</title>
    <link>${esc(base)}</link>
    <atom:link href="${esc(base)}feed.xml" rel="self" type="application/rss+xml"/>
    <description>Un post LinkedIn par jour, du 1er au 24 décembre ${year}.</description>
    <language>fr</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items.join('\n')}
  </channel>
</rss>
`;
fs.writeFileSync(path.join(dir, 'feed.xml'), xml);
console.log(`feed.xml : ${items.length} item(s)`);
