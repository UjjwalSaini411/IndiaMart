import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import FloatingActions from "../components/FloatingActions";
import EnquireModal from "../components/EnquireModal";
import { project } from "../data/project";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "India WorldMart | Premium SCO Plots on Dwarka Expressway, Gurgaon",
  description: "Invest in premium SCO (Shop-Cum-Office) plots at India WorldMart on Dwarka Expressway, Sector 88A, Gurgaon. Outstanding business and investment opportunities.",
  keywords: ["India WorldMart", "SCO plots Gurgaon", "Dwarka Expressway property", "Commercial real estate Gurgaon", "Sector 88A SCO plots", "Gurgaon real estate investment", "IndiaMart SCO"],
  robots: "index, follow",
  openGraph: {
    title: "India WorldMart | Premium SCO Plots on Dwarka Expressway",
    description: "Invest in premium SCO (Shop-Cum-Office) plots at India WorldMart on Dwarka Expressway, Sector 88A, Gurgaon. High ROIs and modern infrastructure.",
    url: "https://indiaworldmart.com",
    siteName: "India WorldMart",
    images: [
      {
        url: "/images/gallery/InvestmentPlan.jpg",
        width: 1200,
        height: 630,
        alt: "India WorldMart SCO Plots on Dwarka Expressway",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "India WorldMart | Premium SCO Plots on Dwarka Expressway",
    description: "Invest in premium SCO plots at India WorldMart on Dwarka Expressway.",
    images: ["/images/gallery/InvestmentPlan.jpg"],
  },
  alternates: {
    canonical: "https://indiaworldmart.com",
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "name": "India WorldMart",
  "image": "https://indiaworldmart.com/images/gallery/InvestmentPlan.jpg",
  "description": "Premium SCO (Shop-Cum-Office) plots strategically located on Dwarka Expressway, Sector 88A, Gurgaon.",
  "url": "https://indiaworldmart.com",
  "telephone": project.contactInfo.phone,
  "email": project.contactInfo.email,
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Sector 88A, Dwarka Expressway",
    "addressLocality": "Gurgaon",
    "addressRegion": "Haryana",
    "addressCountry": "IN"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={outfit.className}>
        <Navbar />
        {children}
        <FloatingActions contactInfo={project.contactInfo} />
        <EnquireModal />
      </body>
    </html>
  );
}
