const fs = require('fs');
const path = require('path');

const htmlFiles = [];
function walk(dir) {
  for (const f of fs.readdirSync(dir)) {
    if (['.git', '.agents', 'tools', 'node_modules'].includes(f)) continue;
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (f.endsWith('.html')) htmlFiles.push('/' + path.relative('.', p).replace(/\\/g, '/'));
  }
}
walk('.');

const incoming = {};
for (const f of htmlFiles) incoming[f] = [];

for (const f of htmlFiles) {
  const html = fs.readFileSync('.' + f, 'utf8');
  const hrefs = [...html.matchAll(/<a[^>]+href=["']([^"'#?]+)/gi)].map(m => m[1]);
  for (const h of hrefs) {
    let target = h.startsWith('https://jjandcompany.net') ? h.replace('https://jjandcompany.net', '') : h;
    if (target === '' || target === '/') target = '/index.html';
    if (incoming[target] && !incoming[target].includes(f)) {
      incoming[target].push(f);
    }
  }
}

console.log('=== Incoming Internal <a href> Links Count ===');
for (const [page, refs] of Object.entries(incoming).sort((a, b) => a[1].length - b[1].length)) {
  console.log(String(refs.length).padStart(2, ' '), 'links ->', page, refs.length <= 4 ? '(' + refs.join(', ') + ')' : '');
}
