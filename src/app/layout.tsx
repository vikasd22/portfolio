import type { Metadata, Viewport } from "next";
import { Host_Grotesk } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { jsonLd, siteJsonLd } from "@/content/seo";
import "./globals.css";

const host = Host_Grotesk({
  variable: "--font-host",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vikas-dubey.com"),
  title: {
    default: "Vikas Dubey · Senior AI engineer & technical leader, Copenhagen",
    template: "%s · Vikas Dubey, AI engineer",
  },
  description:
    "Vikas Dubey, PhD, is a senior AI engineer and technical leader in Copenhagen, Denmark. He builds AI products, LLM agents, MCP tools and the platforms they run on. PhD in computational biology from the University of Southern Denmark.",
  authors: [{ name: "Vikas Dubey", url: "https://vikas-dubey.com" }],
  creator: "Vikas Dubey",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Vikas Dubey · Senior AI engineer & technical leader",
    description: "AI products, LLM agents and the platforms they run on. Copenhagen, Denmark.",
    url: "https://vikas-dubey.com",
    siteName: "Vikas Dubey",
    locale: "en_GB",
    type: "profile",
    firstName: "Vikas",
    lastName: "Dubey",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ecebe6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${host.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(siteJsonLd())} />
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
