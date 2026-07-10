import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NhovaX - Plataforma Social de Lives",
  description: "A plataforma social de lives mais inovadora. Conecte-se, transmita ao vivo e monetize o seu conteúdo.",
  keywords: "lives, streaming, social, criadores de conteúdo, NhovaX",
  openGraph: {
    title: "NhovaX - Plataforma Social de Lives",
    description: "A plataforma social de lives mais inovadora.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
