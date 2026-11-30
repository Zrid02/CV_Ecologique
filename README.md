# CV statique (Next.js)

## Démarrer

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # génère le site statique dans out/
```

## Remplir le CV

Tout le contenu est dans `data/cv.js`. Le titre, la description et le `robots: noindex`
sont dans `app/layout.jsx` : retirer le `noindex` une fois le CV définitif.

## Déployer

Copier le contenu de `out/` sur un hébergeur statique (Cloudflare Pages, GitHub Pages,
Infomaniak…). Commande de build : `npm run build`, dossier de sortie : `out`.
Sur GitHub Pages en site de projet, ajouter le `basePath` dans `next.config.js`
(le fichier `public/.nojekyll` est déjà prévu).

## Contraintes à garder

- `output: 'export'` : aucun serveur Node, pas d'API routes, pas d'ISR.
- Pas d'images, pas de polices téléchargées, pas de tracker, pas de formulaire (`mailto:`).
- Une seule page, uniquement des Server Components : zéro JavaScript livré.
  `scripts/static-html.js` retire le runtime React de l'export après le build.
  Si un jour tu ajoutes `"use client"`, il faut retirer cette étape du script `build`.
- `@media print` dans `app/globals.css` : Ctrl+P donne un PDF propre, sans fichier à héberger.

## Mesurer

EcoIndex (extension navigateur) et Lighthouse sur l'URL **déployée**, pas en local.
Cible : grade A, moins de 50 requêtes, moins de 500 Ko, Lighthouse ≥ 90 en performance
et accessibilité.
