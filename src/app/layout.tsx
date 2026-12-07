import "./globals.css";
import React from "react";
import type { Metadata } from "next";
import { Montserrat, Unbounded, VT323, Exo_2, Roboto } from "next/font/google";
import Navbar from "./_components/Navbar";
import StripeModal from "./_components/StripeModal";
import { SITE_URL } from "@/data/cases";

const exo2 = Exo_2({
  subsets: ["latin"],
  variable: "--font-exo-2",
});

const msdos = VT323({
  subsets: ["latin"],
  variable: "--font-ms-dos",
  weight: ["400"],
});

const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
});
const montserrat = Montserrat({
  subsets: ["latin"],
  // display: "swap",
  variable: "--font-main-title",
});

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-common",
  weight: ["400", "500", "700"],
});

const siteDescription =
  "Software engineer based in Barcelona. Head of Engineering at Matinno and independent consultant in business process automation and systems integration, with a focus on financial workflows.";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Adriana Ito",
  url: SITE_URL,
  jobTitle: "Software Engineer",
  email: "mailto:contact@adrianaito.com",
  address: { "@type": "PostalAddress", addressLocality: "Barcelona", addressCountry: "ES" },
  sameAs: [
    "https://www.linkedin.com/in/adriana-ito/",
    "https://github.com/Adrianaito",
  ],
  knowsAbout: [
    "Business process automation",
    "Systems integration",
    "Payment automation",
    "React",
    "Next.js",
    "Python",
    "AWS",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Adriana Ito | Software Engineer",
  description: siteDescription,
  icons: {
    icon: "/hedgehog.svg",
  },
  openGraph: {
    title: "Adriana Ito | Software Engineer",
    description: siteDescription,
    url: SITE_URL,
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${unbounded.variable} ${montserrat.variable} ${msdos.variable} ${exo2.variable} ${roboto.variable}`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {/* <Navbar>{children}</Navbar> */}
        <Navbar />
        {children}
        <StripeModal />
      </body>
    </html>
  );
}
