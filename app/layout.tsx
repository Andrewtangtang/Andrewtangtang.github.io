import type { Metadata } from "next";
import Link from "next/link";
import { SocialIcons } from "./components";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://andrewtangtang.github.io"),
  title: {
    default: "Yun-Tang Chang (張昀棠)",
    template: "%s — Yun-Tang Chang",
  },
  description: "Yun-Tang (Andrew) Chang 張昀棠 — systems researcher at NCKU and NTU working on databases (DuckDB), confidential VMs, and stream processing.",
  verification: { google: "haewJpRk17UbgBSRGS3VYFPk-PmV4z1pRcZPLV8DkeY" },
  openGraph: {
    type: "profile",
    title: "Yun-Tang Chang (張昀棠)",
  },
  twitter: {
    card: "summary",
    title: "Yun-Tang Chang (張昀棠)",
  },
};

const navItems = [
  ["Experience", "/experience"],
  ["Projects", "/projects"],
  ["Writing", "/writing"],
  ["Research", "/research"],
] as const;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Yun-Tang Chang",
  alternateName: ["張昀棠", "Andrew Chang", "Yun-Tang (Andrew) Chang", "YunTang Chang", "Chang Yun-Tang"],
  url: "https://andrewtangtang.github.io/",
  image: "https://andrewtangtang.github.io/personal_image.JPG",
  email: "mailto:candrew9213@gmail.com",
  alumniOf: { "@type": "CollegeOrUniversity", name: "National Cheng Kung University" },
  affiliation: { "@type": "CollegeOrUniversity", name: "National Taiwan University" },
  sameAs: ["https://github.com/Andrewtangtang", "https://www.linkedin.com/in/yun-tang-chang/"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <header className="site-header">
          <div className="shell nav-wrap">
            <Link className="wordmark" href="/" aria-label="Yun-Tang Andrew Chang, home">Yun-Tang(Andrew), Chang</Link>
            <nav className="desktop-nav" aria-label="Main navigation">
              {navItems.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
              <a className="nav-cv" href="/cv.pdf" target="_blank">CV ↗</a>
              <SocialIcons />
            </nav>
            <details className="mobile-nav">
              <summary aria-label="Open navigation"><span /><span /></summary>
              <nav aria-label="Mobile navigation">
                {navItems.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
                <a href="/cv.pdf" target="_blank">CV ↗</a>
                <SocialIcons className="social-icons social-icons--mobile" />
              </nav>
            </details>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="shell footer-grid">
            <div><strong>Yun-Tang Chang</strong></div>
            <div className="footer-links">
              <a href="mailto:candrew9213@gmail.com">Email</a>
              <a href="https://github.com/Andrewtangtang" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/yun-tang-chang/" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
            <p>© {new Date().getFullYear()}</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
