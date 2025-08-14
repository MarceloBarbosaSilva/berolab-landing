import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Marcelo Barbosa Silva - Desenvolvedor de Software 💻",
  description: "Desenvolvedor de Software em formação, especializado em C#, HTML, CSS, JavaScript e Design Patterns. Estudante de Análise e Desenvolvimento de Sistemas sempre em busca de novos desafios! 🚀",
  keywords: "desenvolvedor, software, C#, JavaScript, HTML, CSS, design patterns, ADS, programação, portfolio, Marcelo Barbosa Silva",
  authors: [{ name: "Marcelo Barbosa Silva" }],
  openGraph: {
    title: "Marcelo Barbosa Silva - Desenvolvedor de Software",
    description: "Desenvolvedor apaixonado por tecnologia, transformando café em código e criando soluções que fazem a diferença!",
    siteName: "Marcelo.dev",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marcelo Barbosa Silva - Desenvolvedor de Software",
    description: "Desenvolvedor apaixonado por tecnologia, transformando café em código e criando soluções que fazem a diferença!",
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
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💻</text></svg>" />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
