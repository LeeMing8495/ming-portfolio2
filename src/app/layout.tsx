import { SiteFooter } from "@/components/site-footer";
import { BackToTop } from "@/components/back-to-top";
import { BackgroundSparkles } from "@/components/background-sparkles";
import { PortfolioMotion } from "@/components/portfolio-motion";
import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";

import "./globals.css";
import "./console-theme.css";
import localFont from "next/font/local";
const displayFont = localFont({
  src: "../../public/fonts/CabinetGrotesk-Medium.ttf",
  variable: "--font-display",
  display: "swap",
});
export const metadata: Metadata = {
  ...(DATA.url ? { metadataBase: new URL(DATA.url) } : {}),
  title: {
    default: `${DATA.name} · Senior Software Engineer`,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  openGraph: {
    title: `${DATA.name} · Senior Software Engineer`,
    description: DATA.description,
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: Boolean(DATA.url), follow: Boolean(DATA.url) },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={displayFont.variable}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
        >
          <TooltipProvider>
            <BackgroundSparkles />
            <a className="skip-link" href="#main">
              Skip to content
            </a>
            <Navbar />
            <PortfolioMotion />
            {children}
            <SiteFooter />
            <BackToTop />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
