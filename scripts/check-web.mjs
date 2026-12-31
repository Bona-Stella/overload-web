import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const config = readFileSync('deploy/Caddyfile', 'utf8');
const policy = config.match(/Content-Security-Policy "([^"]+)"/)[1];
const hashes = { script: new Set(), style: new Set() };
const files = new Map();
const pages = [];
for (const entry of readdirSync('dist', { recursive: true, withFileTypes: true })) {
  const path = join(entry.parentPath, entry.name);
  const name = relative('dist', path).split(sep).join('/');
  assert(!name.split('/').some(part => part.startsWith('.')), name);
  if (entry.isDirectory()) continue;
  assert(entry.isFile(), name);
  const route = '/' + name.replace(/(^|\/)index\.html$/, '$1');
  const bytes = readFileSync(path);
  files.set(route, bytes);
  if (route.startsWith('/_astro/')) {
    assert(/\.[\w-]{8}\.(css|js)$/.test(route), 'Unexpected immutable path ' + route);
  } else if (!route.endsWith('/')) {
    assert(/^(brand\/[\w.-]+\.(svg|png)|fonts\/[\w.-]+\.woff2|licenses\/[\w.-]+\.txt|favicon\.ico|robots\.txt|sitemap\.xml)$/.test(name), name);
  }
  if (!route.endsWith('/')) continue;
  pages.push(route);
  // HTML parsing normalizes line endings before the browser checks an inline hash.
  const html = bytes.toString('utf8').replace(/\r\n?/g, '\n');
  for (const [, tag, attrs, body] of html.matchAll(/<(script|style)\b([^>]*)>([\s\S]*?)<\/\1>/gi)) {
    if (tag === 'script' && /\bsrc=/.test(attrs)) {
      assert(/\bsrc="\/_astro\/[^"]+\.js"/.test(attrs), route + ': unexpected script');
      continue;
    }
    const digest = createHash('sha256').update(body).digest('base64');
    hashes[tag].add("'sha256-" + digest + "'");
  }
}
assert.equal(pages.length, 24, 'Review the page inventory when routes change');
for (const route of ['/', '/guide/', '/guide/demo/', '/guide/workout/finish/', '/privacy/', '/terms/', '/licenses/']) {
  assert(files.has(route), route);
}

const web = 'https://overload.comma.my';
const app = files.get('/').toString().match(/<a href="(https:[^"]+)" data-app-link/)?.[1];
assert(app, 'Missing app link');
const legal = ['/terms/', '/privacy/'];
const icon = files.get('/brand/icon-512.png');
assert(icon && icon.readUInt32BE(16) === 512 && icon.readUInt32BE(20) === 512);
const indexed = [];
for (const route of pages) {
  const html = files.get(route).toString();
  const head = html.split('</head>')[0];
  const og = new Map([...head.matchAll(/<meta property="og:([^"]+)" content="([^"]*)"/g)]
    .map(([, key, value]) => [key, value]));
  assert.equal(og.get('url'), web + route, route);
  assert.equal(og.get('image'), web + '/brand/icon-512.png', route);
  assert.equal(og.get('image:width'), '512', route);
  assert.equal(og.get('image:height'), '512', route);
  assert(og.get('image:alt')?.trim(), route);
  const footer = html.split('<footer')[1];
  for (const path of legal) assert(footer.includes('href="' + path + '"'), route);
  const noindex = head.includes('<meta name="robots" content="noindex"');
  assert.equal(noindex, legal.includes(route), route);
  if (noindex) {
    const article = html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)?.[1];
    const target = new URL(route.slice(0, -1), app).href;
    assert(article?.includes('href="' + target + '"'), target);
    if (route === '/privacy/') assert.match(article, /Cloudflare/);
  } else {
    assert(head.includes('<link rel="canonical" href="' + web + route + '"'), route);
    indexed.push(web + route);
  }
}
const xml = files.get('/sitemap.xml').toString();
assert(xml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'));
const locations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.deepEqual(locations.sort(), indexed.sort(), 'Sitemap must match indexable pages');
assert.equal(files.get('/robots.txt').toString().trim(), 'User-agent: *\nAllow: /\nSitemap: ' + web + '/sitemap.xml');

// Only print a candidate. Changes to executable code and its allowlist need review together.
for (const tag of ['script', 'style']) {
  const expected = [tag + '-src', "'self'", ...[...hashes[tag]].sort()].join(' ');
  const current = policy.split('; ').find(rule => rule.startsWith(tag + '-src '));
  if (current !== expected) console.error('Review new ' + tag + ' blocks before updating deploy/Caddyfile:\n' + expected);
  assert.equal(current, expected);
}
console.log('Verified', pages.length, 'pages,', files.size, 'files,', hashes.script.size, 'script and', hashes.style.size, 'style hashes');

const port = process.argv[2];
if (port !== undefined) {
  assert(/^\d+$/.test(port) && Number(port) > 0 && Number(port) <= 65535);
  const get = (route, headers = {}) => fetch('http://127.0.0.1:' + port + route, {
    redirect: 'manual', signal: AbortSignal.timeout(5000), headers,
  });
  for (const [route, bytes] of files) {
    const res = await get(route);
    assert.equal(res.status, 200, route);
    assert.equal(res.headers.get('content-security-policy'), policy, route);
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(res.headers.get('cache-control'), route.startsWith('/_astro/')
      ? 'public, max-age=31536000, immutable' : 'no-cache', route);
    if (route.endsWith('.js')) assert.match(res.headers.get('content-type'), /javascript/);
    if (route.endsWith('.css')) assert.match(res.headers.get('content-type'), /text\/css/);
    if (route.endsWith('/')) assert.match(res.headers.get('content-type'), /text\/html/);
    assert(Buffer.from(await res.arrayBuffer()).equals(bytes), route + ': body mismatch');
  }
  for (const route of ['/guide', '/guide/workout/finish']) {
    const res = await get(route);
    assert.equal(res.status, 308);
    assert.equal(res.headers.get('location'), route + '/');
  }
  for (const route of ['/guide/missing/', '/api/', '/sw.js', '/_astro/missing.js', '/.env', '/Dockerfile']) {
    const res = await get(route);
    assert.equal(res.status, 404, route);
    assert.equal(res.headers.get('cache-control'), 'no-store');
    assert.equal(res.headers.get('content-security-policy'), policy);
  }
  const compressed = await get('/guide/', { 'accept-encoding': 'gzip' });
  assert.equal(compressed.headers.get('content-encoding'), 'gzip');
  assert(Buffer.from(await compressed.arrayBuffer()).equals(files.get('/guide/')));
  console.log('HTTP file, cache, CSP, redirect, 404 and compression checks passed');
}
