import type { Metadata } from "next";
import { Outfit } from "next/font/google";

import "./globals.css";
import { ThemeProvider } from "./provider";

// Outfit = closest free (OFL) lookalike to Google's Product Sans, which is
// proprietary and can't be self-hosted. Used for headings and body.
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Rohit Kakkar — Head of Product",
  description:
    "In the age of AI, anyone can build a product. The real game is getting people to keep using it. Rohit Kakkar, Head of Product at Archinza.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/jsm-logo.png" sizes="any" />
      </head>
      <body className={`${outfit.className} ${outfit.variable}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
