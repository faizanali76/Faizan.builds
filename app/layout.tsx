import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host?.includes("localhost") ? "http" : "https");
  const origin = host ? `${protocol}://${host}` : "https://faizan.dev";
  const title = "Faizan Ali - Software Engineer";
  const description =
    "Faizan Ali is a backend-focused full-stack software engineer in Lahore, building calm, useful, and maintainable digital products.";

  return {
    title,
    description,
    keywords: [
      "Faizan Ali",
      "software engineer",
      "backend engineer",
      "full-stack developer",
      "Java Spring Boot",
      "Next.js",
      "Lahore",
      "Pakistan",
    ],
    authors: [{ name: "Faizan Ali" }],
    creator: "Faizan Ali",
    icons: {
      icon: "/favicon.png",
      shortcut: "/favicon.png",
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: origin,
      siteName: "Faizan Ali - Software Engineer",
      images: [
        {
          url: `${origin}/og-v2.png`,
          width: 1731,
          height: 909,
          alt: "Faizan Ali - Software Engineer in Lahore",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${origin}/og-v2.png`],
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
      {/* Browser extensions add attributes to body before React loads. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
