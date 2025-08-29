import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: "Logon AI - Realtime Conversational Agent",
    template: "%s | Logon AI",
  },
  description: "Logon AI is a sophisticated, multimodal conversational AI application built with Next.js and powered by Google's Generative AI. It offers a rich, real-time interactive experience.",
  openGraph: {
      title: "Logon AI - Realtime Conversational Agent",
      description: "A sophisticated, multimodal conversational AI application.",
      url: "https://logon-ai-c5t2l2pcba-uc.a.run.app/",
      siteName: "Logon AI",
      images: [
        {
          url: "https://storage.googleapis.com/stedi-assets/logon-ai-screenshot.png",
          width: 1200,
          height: 630,
        },
      ],
      locale: "en_US",
      type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Logon AI - Realtime Conversational Agent",
    description: "A sophisticated, multimodal conversational AI application.",
    images: ["https://storage.googleapis.com/stedi-assets/logon-ai-screenshot.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn(
          "font-body antialiased",
          inter.variable
        )}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
