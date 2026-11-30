import "./globals.css";

export const metadata = {
  title: "CV — Nessim Rabhi",
  description: "CV en ligne le plus ecologique possible.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
