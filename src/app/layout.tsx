import type { Metadata } from "next";
import "./globals.css";
import Splash from "@/components/Splash";

export const metadata: Metadata = {
  title: "NhovaX - Plataforma Social de Lives",
  description: "A plataforma social de lives mais inovadora. Conecte-se, transmita ao vivo e monetize o seu conteúdo.",
  keywords: "lives, streaming, social, criadores de conteúdo, NhovaX",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "NhovaX - Plataforma Social de Lives",
    description: "A plataforma social de lives mais inovadora.",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "NhovaX"
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NhovaX - Plataforma Social de Lives',
    description: 'A plataforma social de lives mais inovadora.',
    images: ['/logo.png']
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
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.png" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" sizes="192x192" href="/logo-192.png" />
        <link rel="apple-touch-icon" sizes="512x512" href="/logo-512.png" />
      </head>
      <body className="antialiased">
        <Splash />
        {children}
      </body>
    </html>
  );
}

