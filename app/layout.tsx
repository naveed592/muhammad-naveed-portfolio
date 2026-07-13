import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import CursorGlow from "@/components/common/CursorGlow";
import LoadingScreen from "@/components/common/LoadingScreen";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  title: "Muhammad Naveed | SEO Specialist",
  description:
    "Professional SEO Specialist helping businesses grow with Technical SEO, Local SEO, On-Page SEO, Off-Page SEO and Data-Driven SEO Strategies.",

  keywords: [
    "SEO Specialist",
    "Technical SEO",
    "Local SEO",
    "On Page SEO",
    "Off Page SEO",
    "SEO Portfolio",
    "Freelance SEO",
    "Muhammad Naveed",
  ],

  icons: {
    icon: "/public/icon.png",
  },

  openGraph: {
    title: "Muhammad Naveed | SEO Specialist",
    description:
      "Professional SEO Portfolio showcasing Technical SEO, Local SEO and Healthcare SEO projects.",
    images: ["/og-image.png"],
  },
  verification: {
  google: "1cERbHBiFWmzqpXx-KO0UrD2yXWgvexuaa5ij7xeDgo",
},
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geist.variable} antialiased`}>
        <LoadingScreen />
        <CursorGlow />
        {children}
      </body>
    </html>
  );
}