import type { Metadata } from "next";
import "./globals.css";
import ScrollToTop from "@/components/ScrollToTop";

export const metadata: Metadata = {
  title: "El Sol Energy Solutions UK | Smarter Energy. Sustainable Future.",
  description: "Leading provider of sustainable energy solutions in the UK",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}

