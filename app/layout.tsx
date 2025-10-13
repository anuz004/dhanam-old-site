import "./css/style.css";

import { Inter } from "next/font/google";
import localFont from "next/font/local";

import Header from "@/components/ui/header";
import FloatingContact from "@/components/floating-contact";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const nacelle = localFont({
  src: [
    {
      path: "../public/fonts/nacelle-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/nacelle-italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/nacelle-semibold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/nacelle-semibolditalic.woff2",
      weight: "600",
      style: "italic",
    },
  ],
  variable: "--font-nacelle",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Dhanam Finance",
    template: "%s | Dhanam Finance",
  },
  description: "Leading Non-Banking Financial Company offering personalized investment solutions, loans, and financial services. Your trusted partner for financial growth and prosperity.",
  keywords: "NBFC, investment, finance, loans, financial services, Dhanam Finance",
  authors: [{ name: "Dhanam Investment and Finance Pvt. Ltd." }],
  creator: "Dhanam Investment and Finance Pvt. Ltd.",
  publisher: "Dhanam Investment and Finance Pvt. Ltd.",
  openGraph: {
    title: "Dhanam Investment and Finance | Professional NBFC Services",
    description: "Leading Non-Banking Financial Company offering personalized investment solutions, loans, and financial services.",
    url: "https://dhanamfinance.com",
    siteName: "Dhanam Investment and Finance",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dhanam Investment and Finance | Professional NBFC Services",
    description: "Leading Non-Banking Financial Company offering personalized investment solutions, loans, and financial services.",
  },
  // viewport moved to `export const viewport` below per Next.js recommendations
  robots: "index, follow",
};

// Export viewport separately (static object) to satisfy Next.js app metadata rules
export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://dhanamfinance.com" />
        <link rel="icon" href="/images/favicon.ico" sizes="any" />
        <link rel="icon" href="/images/favicon.ico" type="image/x-icon" />
        <link rel="shortcut icon" href="/images/favicon.ico" />
        <meta name="theme-color" content="#D85622" />
        <meta name="msapplication-TileColor" content="#D85622" />
      </head>
      <body
        className={`${inter.variable} ${nacelle.variable} bg-[#F8F6F4] font-inter text-base text-[#0A1C36] antialiased`}
      >
        <div className="flex min-h-screen flex-col overflow-hidden supports-[overflow:clip]:overflow-clip">
          <Header />
          {children}
          <FloatingContact />
        </div>
      </body>
    </html>
  );
}
