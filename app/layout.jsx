import './globals.css'

export const metadata = {
  title: 'CV — Prénom NOM',
  description: 'CV en ligne — à compléter.',
  // À retirer une fois le CV rempli et publié.
  robots: { index: false, follow: false },
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
