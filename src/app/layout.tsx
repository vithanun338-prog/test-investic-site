import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "INVESTIC",
  description: "INVESTIC — Investment Intelligence & Consulting",
  openGraph: {
    title: "INVESTIC",
    description: "Investment Intelligence & Consulting",
    url: "https://example.com",
    siteName: "INVESTIC",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "INVESTIC",
    description: "Investment Intelligence & Consulting",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
