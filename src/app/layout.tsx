import type { Metadata } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { Navbar } from "@/components/layout/Navbar";
import { FooterSection } from "@/components/layout/FooterSection";

export const metadata: Metadata = {
  title: "Axon | Performance Marketing & Attribution Studio",
  description:
    "Full funnel paid media, conversion architecture, and live revenue attribution built for fast growing brands.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=TikTok+Sans:opsz,wght@12..36,300;12..36,400;12..36,500;12..36,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-cream text-coal antialiased selection:bg-marigold selection:text-coal">
        <SmoothScrollProvider>
          <Navbar />
          <main>{children}</main>
          <FooterSection />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
