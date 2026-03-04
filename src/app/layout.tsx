import type { Metadata } from "next";
import "./globals.css";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";

export const metadata: Metadata = {
  title: "AI Made Simple — For Everyone",
  description: "Discover how Generative AI can help you in your daily life. Simple, friendly, and designed for non-techies and senior citizens.",
  openGraph: {
    title: "AI Made Simple — For Everyone",
    description: "Simple, friendly AI guidance for senior citizens and non-techies. Learn how AI tools can help your daily routine.",
    type: "website",
    locale: "en_US",
    siteName: "AI Made Simple",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Made Simple — For Everyone",
    description: "Discover how Generative AI can help you in your daily life. Simple, friendly, and designed for non-techies and senior citizens.",
  },
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
  themeColor: "#ffffff",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "AI Simple",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ErrorReporter />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "YourApp", "version": "1.0.0", "greeting": "hi"}'
        />
        {children}
        <VisualEditsMessenger />
      </body>
    </html>
  );
}
