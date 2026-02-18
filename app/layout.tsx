import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// --- Branding & SEO Metadata ---
export const metadata: Metadata = {
  title: {
    default: "YourCoder.in | Premium Web Development Agency",
    template: "%s | YourCoder.in",
  },
  description: "YourCoder.in delivers high-performance websites, custom web applications, and JAMstack solutions. Managed by experts in Moradabad.",
  keywords: ["Web Development", "Next.js", "JAMstack", "YourCoder", "Web Design Moradabad", "Freelance Developer"],
  authors: [{ name: "YourCoder Team", url: "https://yourcoder.in" }],
  creator: "YourCoder.in",
  metadataBase: new URL("https://yourcoder.in"),
  icons: {
    icon: "/favicon.ico", // Public folder mein apna logo zaroor rakhein
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://yourcoder.in",
    title: "YourCoder.in - Building the Future of Web",
    description: "Expert web solutions for your business. From landing pages to complex web apps.",
    siteName: "YourCoder.in",
  },
  twitter: {
    card: "summary_large_image",
    title: "YourCoder.in",
    description: "Modern web development at its best.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-slate-900`}
      >
        {/* Aap yahan Navbar ya Footer globally add kar sakte hain */}
        <main className="min-height-screen">
          {children}
        </main>
      </body>
    </html>
  );
}