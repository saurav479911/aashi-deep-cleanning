import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://aashideepcleaning.com'),
  title: {
    default: "Aashi Deep Cleaning Services | Noida & Greater Noida NCR",
    template: "%s | Aashi Deep Cleaning Services",
  },
  description: "Aashi Deep Cleaning is a fast-growing local startup providing professional deep cleaning services across Noida and Greater Noida (NCR). Contact us for a spotless space.",
  keywords: ["Deep Cleaning", "Home Cleaning", "Office Cleaning", "Noida", "Greater Noida", "Startup Cleaning", "NCR"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`} data-scroll-behavior="smooth">
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css" />
      </head>
      <body className="min-h-full flex flex-col font-sans text-slate-800 bg-slate-50">
        <Header />
        <main className="grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
