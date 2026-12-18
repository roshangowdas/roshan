import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Roshan Gowda S — Full-Stack Developer Portfolio",
  description:
    "Full-Stack Developer & Information Science and Engineering undergraduate (2027) skilled in React.js, Node.js, Express.js, MongoDB, and PostgreSQL.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@900&display=swap"
        />
        <link rel="stylesheet" href="https://fonts.cdnfonts.com/css/gang-of-three" />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[#f6f4f0] text-[#171412]">{children}</body>
    </html>
  );
}
