import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";

import { siteConfig } from "@/config/site";

import "./globals.css";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-heading",
  subsets: ["latin"],
});

const title = "Velho Ofício Barbearia | Corte e barba com hora marcada";
const description =
  "Corte, barba e acabamento com preço à vista e agendamento online em 5 passos. Barbearia em Brasília – DF (projeto conceitual).";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description,
  applicationName: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: siteConfig.name,
    title,
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title, description },
  // Marca fictícia: não deve aparecer em buscas.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#1b1917",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
