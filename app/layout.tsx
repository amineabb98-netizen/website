import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Video Prompt Factory — Shazam for AI Videos",
    template: "%s | Video Prompt Factory",
  },
  description:
    "Paste any TikTok or YouTube URL and get scene-by-scene AI video prompts in 10 seconds. Ready to copy into AutoFlow, Flow Omni, Veo, Sora & more.",
  keywords: [
    "AI video prompts",
    "video to prompt",
    "AI video generator",
    "reverse engineer AI video",
    "AutoFlow prompts",
    "Flow Omni",
    "Veo prompts",
    "TikTok AI video",
  ],
  metadataBase: new URL("https://videopromptfactory.com"),
  openGraph: {
    title: "Video Prompt Factory — Shazam for AI Videos",
    description:
      "Paste any video URL. Get scene-by-scene prompts in 10 seconds.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Video Prompt Factory",
    description:
      "Paste any video URL. Get scene-by-scene prompts in 10 seconds.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
