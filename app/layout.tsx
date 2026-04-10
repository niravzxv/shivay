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

export const metadata: Metadata = {
  metadataBase: new URL("https://shivayinfotech.org"),
  title: {
    default: "Shivay Infotech | Dedicated AI & Compute Infrastructure",
    template: "%s | Shivay Infotech",
  },
  description:
    "Dedicated AI and compute infrastructure with full server control, predictable monthly pricing, and India-based low latency.",
  keywords: [
    "dedicated AI infrastructure",
    "dedicated GPU server India",
    "AI compute hosting",
    "dedicated compute servers",
    "LLM inference hosting",
    "stable diffusion server",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://shivayinfotech.org",
    title: "Shivay Infotech | Dedicated AI & Compute Infrastructure",
    description:
      "Run AI workloads and host production apps on dedicated servers with predictable cost.",
    siteName: "Shivay Infotech",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shivay Infotech | Dedicated AI & Compute Infrastructure",
    description:
      "Dedicated compute servers for AI inference, model training, and production APIs.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}else{document.documentElement.classList.remove('dark')}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
