import type { Metadata } from "next";
import { GyroscopeCursor } from "@/components/ui/gyroscope-cursor";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Roshan Gowda S — Engineering Portfolio",
  description:
    "Information Science & Engineering undergraduate (B.E. ISE 2027) and Frontend Intern skilled in React.js, Next.js, Node.js, Express.js, MongoDB, and PostgreSQL.",
  keywords: [
    "Roshan Gowda S",
    "B.E. ISE 2027",
    "Information Science and Engineering",
    "React.js",
    "Next.js",
    "Node.js",
    "MERN Stack",
    "PostgreSQL",
    "Portfolio",
  ],
  authors: [{ name: "Roshan Gowda S" }],
  openGraph: {
    title: "Roshan Gowda S — Engineering Portfolio",
    description:
      "B.E. ISE undergraduate (2027) building modern web experiences with React.js, Next.js, Node.js, Express.js, MongoDB, and PostgreSQL.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/roshan-photo.jpg",
        width: 800,
        height: 800,
        alt: "Roshan Gowda S — B.E. ISE Undergraduate",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Roshan Gowda S — Engineering Portfolio",
    description:
      "B.E. ISE undergraduate (2027) skilled in React.js, Next.js, Node.js, Express.js, MongoDB, and PostgreSQL.",
    images: ["/images/roshan-photo.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="preload"
          href="/fonts/gang-of-three.woff"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@900&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[#f6f4f0] text-[#171412]">
        <GyroscopeCursor color="#ff4829" outlineColor="#fbf9f5" size={26} />
        {children}
      </body>
    </html>
  );
}
