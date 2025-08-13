import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BeroLab - A Incubadora dos Indie Hackers Brasileiros 🚀",
  description: "Plataforma gamificada para desenvolvedores indie. Aprenda, conecte, crie e monetize seus projetos em uma comunidade incrível de hackers brasileiros! 💻⚗️",
  keywords: "indie hackers, programação, startups, SaaS, desenvolvimento, Brasil, comunidade tech, gamificação",
  authors: [{ name: "BeroLab" }],
  openGraph: {
    title: "BeroLab - A Incubadora dos Indie Hackers Brasileiros",
    description: "Transforme suas ideias em startups lucrativas! Junte-se à maior comunidade de indie hackers do Brasil.",
    url: "https://berolab.com",
    siteName: "BeroLab",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BeroLab - A Incubadora dos Indie Hackers Brasileiros",
    description: "Transforme suas ideias em startups lucrativas! Junte-se à maior comunidade de indie hackers do Brasil.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚗️</text></svg>" />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
