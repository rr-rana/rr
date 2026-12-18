import localFont from "next/font/local";
import Script from "next/script";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Opening } from "@/components/opening";
import { profile, siteUrl } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import "./globals.css";

const sans = localFont({
  src: "./fonts/geist.woff2",
  variable: "--geist",
  weight: "100 900",
});
const serif = localFont({
  src: "./fonts/serif.woff2",
  variable: "--serif",
  style: "italic",
});
const hand = localFont({
  src: "./fonts/hand.woff2",
  variable: "--hand",
  weight: "500",
  preload: false,
});
const metadata = pageMetadata("/", profile.title);
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: siteUrl,
  image: new URL(profile.headshot, siteUrl).href,
  email: profile.email,
  sameAs: [profile.github, profile.linkedin, profile.upwork].filter(Boolean),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
};
const ga = process.env.NEXT_PUBLIC_GA_ID;

const RootLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => (
  <html
    lang="en"
    suppressHydrationWarning
    data-scroll-behavior="smooth"
    className={[sans.variable, serif.variable, hand.variable].join(" ")}
  >
    <body id="top">
      <script
        dangerouslySetInnerHTML={{
          __html: `
            try {
              if (localStorage.getItem("theme") === "dark") document.documentElement.dataset.theme = "dark";
            } catch {}
            if (location.pathname === "/" && !location.hash &&
                !matchMedia("(prefers-reduced-motion: reduce)").matches &&
                performance.getEntriesByType("navigation")[0]?.type !== "back_forward") {
              document.documentElement.dataset.opening = "";
              const skip = () => delete document.documentElement.dataset.opening;
              window.addEventListener("focusin", skip, { once: true });
              window.addEventListener("hashchange", skip, { once: true });
            }
          `,
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
      <Opening />
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 bg-paper p-3 z-50"
        href="#main"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      {ga && /^G-[A-Z0-9]+$/.test(ga) && (
        <>
          <Script
            src={"https://www.googletagmanager.com/gtag/js?id=" + ga}
            strategy="lazyOnload"
          />
          <Script
            id="analytics"
            strategy="lazyOnload"
          >{`window.dataLayer=window.dataLayer||[]; function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}');`}</Script>
        </>
      )}
    </body>
  </html>
);
export { metadata };
export default RootLayout;
