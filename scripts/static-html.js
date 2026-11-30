const fs = require('node:fs')
const path = require('node:path')

// next build produit un HTML autonome : sans composant client, le runtime React
// ne sert à rien. On le retire de l'export pour ne livrer que HTML + CSS.
const out = path.join(__dirname, '..', 'out')
for (const entry of fs.readdirSync(out, { withFileTypes: true })) {
  if (!entry.name.endsWith('.html')) continue
  const file = path.join(out, entry.name)
  const html = fs.readFileSync(file, 'utf8')
    .replace(/<link[^>]+rel="preload"[^>]+as="script"[^>]*>/g, '')
    .replace(/<link[^>]+as="script"[^>]+rel="preload"[^>]*>/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '')
  fs.writeFileSync(file, html)
}
