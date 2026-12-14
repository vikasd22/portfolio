import type { Metadata, Viewport } from "next";
import { Host_Grotesk } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const host = Host_Grotesk({
  variable: "--font-host",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vikas-dubey.com"),
  title: {
    default: "Vikas Dubey · AI engineer",
    template: "%s · Vikas Dubey",
  },
  description:
    "Vikas Dubey is an AI engineer and tech lead in Copenhagen. He builds AI products, agents and the platforms they run on. Before that he simulated proteins for a PhD.",
  openGraph: {
    title: "Vikas Dubey · AI engineer",
    description: "AI products, agents and the platforms they run on. Copenhagen.",
    url: "https://vikas-dubey.com",
    siteName: "Vikas Dubey",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ecebe6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${host.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
