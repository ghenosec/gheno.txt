import type { Metadata, Viewport } from "next";
import { Fira_Code, Geist } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

const mono = Fira_Code({ variable: "--font-mono", subsets: ["latin"] });
const sans = Geist({ variable: "--font-sans", subsets: ["latin"] });

const description = `${profile.name} — ${profile.role}. Portfólio em formato de sistema operacional: experiências, projetos, destaques e currículo.`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: { default: "Gheno.txt — Lucas Carmona Gheno", template: "%s · Gheno.txt" },
  description,
  authors: [{ name: profile.name, url: profile.links.github }],
  openGraph: {
    title: "Gheno.txt — Lucas Carmona Gheno",
    description,
    url: "/",
    siteName: "Gheno.txt",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/pc-art.png", width: 256, height: 256, alt: "Gheno.txt" }],
  },
  twitter: { card: "summary", title: "Gheno.txt", description },
};

export const viewport: Viewport = {
  themeColor: "#f0ede4",
};

// Aplica o tema antes da primeira pintura: light por padrão; dark só se o visitante escolher.
const themeScript = `try{var t=localStorage.getItem('gheno:theme');if(t!=='dark')t='light';document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${mono.variable} ${sans.variable}`}>{children}</body>
    </html>
  );
}
