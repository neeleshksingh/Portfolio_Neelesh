import type { Metadata, Viewport } from "next";
import { Funnel_Display, Funnel_Sans } from "next/font/google";
import { Footer } from "@/components/contact/footer";
import { Navbar } from "@/components/navigation/navbar";
import { RevealObserver } from "@/components/ui/reveal-observer";
import { site } from "@/data/site";
import { hasResume } from "@/lib/assets";
import "./globals.css";

const head = Funnel_Display({ variable: "--font-head", subsets: ["latin"] });
const body = Funnel_Sans({ variable: "--font-body", subsets: ["latin"] });

const title = `${site.name} | Data engineering and analytics`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.intro,
  alternates: { canonical: "./" },
  openGraph: { type: "website", title, description: site.intro, siteName: site.name, url: "/" },
  twitter: { card: "summary_large_image", title, description: site.intro },
};

export const viewport: Viewport = {
  themeColor: "#f8f7f4",
  width: "device-width",
  initialScale: 1,
};

// Runs before first paint. Light unless the visitor has chosen dark before.
const boot = `(function(){var d=document.documentElement;d.classList.add("js");try{if(localStorage.getItem("theme")==="dark"){d.dataset.theme="dark"}}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      data-scroll-behavior="smooth"
      className={`${head.variable} ${body.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <a href="#main" className="sr-only z-50 rounded-md bg-ink px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <Navbar resume={hasResume()} />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
