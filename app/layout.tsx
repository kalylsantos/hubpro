import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "HubPro — Gestão Pública Integrada",
  description: "Portfólio institucional para acompanhar projetos, decisões e resultados da autarquia.",
  openGraph: {
    title: "HubPro — Gestão Pública Integrada",
    description: "Projetos públicos. Decisões claras.",
    images: [{ url: "/og.png", width: 1733, height: 909, alt: "HubPro — Projetos públicos. Decisões claras." }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body></html>;
}
