const fs = require('node:fs')
const path = require('node:path')

// next build produit un HTML autonome : sans composant client, ni script ni CSS
// externe ne sont nécessaires. On inline la CSS et on retire le reste de l'export.
const out = path.join(__dirname, '..', 'out')
let inlined = false
for (const entry of fs.readdirSync(out, { withFileTypes: true })) {
  if (!entry.name.endsWith('.html')) continue
  const file = path.join(out, entry.name)
  let html = fs.readFileSync(file, 'utf8')
    .replace(/<link[^>]+rel="preload"[^>]+as="script"[^>]*>/g, '')
    .replace(/<link[^>]+as="script"[^>]+rel="preload"[^>]*>/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '')
  const cssLink = html.match(/<link rel="stylesheet" href="([^"]+)"[^>]*>/)
  if (cssLink) {
    const cssPath = path.join(out, cssLink[1].slice(cssLink[1].indexOf('/_next/') + 1))
    html = html.replace(cssLink[0], `<style>${fs.readFileSync(cssPath, 'utf8')}</style>`)
    inlined = true
  }
  fs.writeFileSync(file, html)
}

// shortcut: le reste de _next et les .txt ne sont pas référencés par le HTML,
// à revoir si un composant client ou un autre fichier statique est ajouté
if (inlined) fs.rmSync(path.join(out, '_next'), { recursive: true, force: true })
for (const entry of fs.readdirSync(out, { recursive: true })) {
  if (entry.endsWith('.txt')) fs.unlinkSync(path.join(out, entry))
}
fs.rmSync(path.join(out, '_not-found'), { recursive: true, force: true })
