import type { Metadata, Viewport } from "next";
import { Google_Sans_Flex } from "next/font/google";
import "./globals.css";

const flex = Google_Sans_Flex({
  variable: "--font-flex",
  subsets: ["latin"],
  axes: ["ROND", "wdth"],
  // Next.js has no measures of this typeface to make one from.
  adjustFontFallback: false,
});

const title = "Some: Simple, Opinionated Media Experience";
const description =
  "One small app for YouTube, YouTube Music, your own music and videos, and tools such as song recognition and file transfer. For Android and Windows. No account, no sign-in, no ads.";

export const metadata: Metadata = {
  // Links to the social image have to be whole ones, so they need to know where the site is.
  metadataBase: process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined,
  title,
  description,
  openGraph: { title, description, type: "website", siteName: "Some" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#c8f07a" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={flex.variable}>
      <body>{children}</body>
    </html>
  );
}
