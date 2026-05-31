import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Manrope } from "next/font/google";



export const metadata: Metadata = {
  title: 'Apple Univers | Luxury Tech Accessories in Tunisia',
  description: 'Discover premium cases and accessories for Apple, Samsung, and JBL. Elevate your device with exclusive designs and unparalleled quality. Shop luxury tech in Tunisia.',
  keywords: ["luxury tech, premium cases, Apple accessories, Samsung devices, JBL, Tunisia, high-end electronics, tech protection, designer cases"],
  openGraph: {
    "title": "Apple Univers | Luxury Tech Accessories",
    "description": "Curated premium cases and accessories for Apple, Samsung, and JBL in Tunisia. Elevate your device with exclusive designs and unparalleled quality.",
    "url": "https://appleunivers.tn",
    "siteName": "Apple Univers",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/smartphone-device-with-minimalist-monochrome-background_23-2150763305.jpg",
        "alt": "Luxury iPhone 15 Pro Max case"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Apple Univers | Luxury Tech Accessories",
    "description": "Curated premium cases and accessories for Apple, Samsung, and JBL in Tunisia. Elevate your device with exclusive designs and unparalleled quality.",
    "images": [
      "http://img.b2bpic.net/free-photo/smartphone-device-with-minimalist-monochrome-background_23-2150763305.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${manrope.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
