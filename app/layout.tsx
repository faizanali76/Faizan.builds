import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inspiration } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const inspiration = Inspiration({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host?.includes("localhost") ? "http" : "https");
  const origin = host ? `${protocol}://${host}` : "https://faizan.dev";
  const title = "Faizan — Software Engineer";
  const description =
    "Faizan is a software engineer based in Lahore, Pakistan, building calm, useful, and maintainable digital products.";

  return {
    title,
    description,
    keywords: [
      "Faizan",
      "software engineer",
      "full-stack developer",
      "product engineering",
      "Lahore",
      "Pakistan",
    ],
    authors: [{ name: "Faizan" }],
    creator: "Faizan",
    icons: {
      icon: "/favicon.png",
      shortcut: "/favicon.png",
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: origin,
      siteName: "Faizan — Software Engineer",
      images: [
        {
          url: `${origin}/og.png`,
          width: 1200,
          height: 630,
          alt: "Faizan — Software Engineer based in Lahore",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${origin}/og.png`],
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f7f4",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${inspiration.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
