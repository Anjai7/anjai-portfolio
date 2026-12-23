import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://anjai-portfolio.vercel.app"),
  title: "Anjai S — Application Security & VAPT",
  description:
    "Final-year CSE student (2027) targeting VAPT and application security roles. eJPT & ICCA certified, TryHackMe Top 1%, lab reports, QA testing, and verified credentials.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Anjai S — Application Security & VAPT",
    description:
      "Final-year CSE student (2027), eJPT & ICCA certified, TryHackMe Top 1%. Lab reports, write-ups, and verified credentials.",
    url: "https://anjai-portfolio.vercel.app/",
    siteName: "Anjai S Portfolio",
    type: "website",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Anjai S",
  url: "https://anjai-portfolio.vercel.app/",
  jobTitle: "Final-Year B.E. CSE Student — VAPT & Application Security",
  email: "mailto:anjai0600@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nagercoil",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Stella Mary's College of Engineering",
  },
  sameAs: [
    "https://www.linkedin.com/in/anjai-s/",
    "https://github.com/Anjai7",
    "https://tryhackme.com/p/AnjaiS",
    "https://www.credly.com/users/anjai-s",
  ],
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      name: "eLearnSecurity Junior Penetration Tester (eJPT)",
      recognizedBy: { "@type": "Organization", name: "INE Security" },
      url: "https://www.credential.net/5b29e9d6-6b58-42ae-a595-c2b78398b803",
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "INE Certified Cloud Associate (ICCA)",
      recognizedBy: { "@type": "Organization", name: "INE" },
      url: "https://www.credential.net/acc9626b-de21-44f7-8a33-bfe86b029183",
    },
  ],
};

const themeScript = `(function(){try{if(localStorage.getItem('theme')==='dark'){document.documentElement.classList.add('dark')}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${ibmPlexSans.variable} ${ibmPlexMono.variable} scroll-smooth`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg)] font-sans text-[var(--ink)] antialiased">
        {children}
      </body>
    </html>
  );
}
