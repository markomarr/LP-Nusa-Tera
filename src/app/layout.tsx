import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import Providers from "@/components/ui/Providers";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nusa Tera Studio: Arsitek & Desain Interior Premium Indonesia",
  description:
    "Studio arsitektur dan interior premium yang memadukan kearifan Nusantara dengan estetika kontemporer. Konsultasi gratis untuk hunian dan ruang komersial Anda.",
  keywords: [
    "arsitek profesional Indonesia",
    "modern Indonesian architecture",
    "desain interior premium",
    "studio arsitektur Bali",
    "Nusa Tera Studio",
  ],
  openGraph: {
    title: "Nusa Tera Studio: Arsitek & Desain Interior Premium",
    description:
      "Memadukan kearifan Nusantara dengan estetika kontemporer untuk hunian dan ruang komersial yang melampaui ekspektasi.",
    type: "website",
    locale: "id_ID",
    siteName: "Nusa Tera Studio",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://nusa-tera-studio.vercel.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        {/* Material Symbols Outlined icon font (tidak didukung next/font, dimuat via stylesheet) */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Nusa Tera Studio",
              description:
                "Studio arsitektur dan interior premium yang memadukan kearifan Nusantara dengan estetika kontemporer.",
              url: "https://nusa-tera-studio.vercel.app",
              telephone: "+6288200785504",
              address: {
                "@type": "PostalAddress",
                addressCountry: "ID",
              },
              sameAs: [],
            }),
          }}
        />
      </head>
      <body
        className={`${newsreader.variable} ${plusJakartaSans.variable} ${spaceGrotesk.variable} bg-background font-jakarta text-body antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
