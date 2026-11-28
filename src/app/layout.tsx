import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FFE091",
};

export const metadata: Metadata = {
  title: "Locket Gold – Nâng Cấp Locket Gold Giá Rẻ, Không Cần iCloud | LocketGold",
  description:
    "Hệ thống nâng cấp Locket Gold giá rẻ, tự động 24/7 chỉ với Username. Không cần iCloud hay mật khẩu, kích hoạt sau 5s, tặng kèm Spotify Premium & YouTube Premium, bảo hành trọn đời #1 Việt Nam.",
  keywords:
    "locket gold, locketgold, mua locket gold, nâng cấp locket gold, locket gold giá rẻ, locket premium, mua tài khoản locket, locket không cần icloud",
  openGraph: {
    type: "website",
    siteName: "LocketGold",
    url: "https://locketgold.lol",
    title: "Locket Gold – Nâng Cấp Locket Gold Giá Rẻ, Không Cần iCloud | LocketGold",
    description:
      "Kích hoạt tự động 5s chỉ bằng Username. Tặng kèm Spotify Premium + YouTube Premium không quảng cáo.",
    images: ["/assets/locket_official/assets/og-index.gif"],
    locale: "vi_VN",
  },
  icons: {
    icon: [
      { url: "/assets/locket_official/favicon.svg", type: "image/svg+xml" },
      { url: "/images/favicon.ico", type: "image/x-icon" },
    ],
    apple: "/images/logo-locket-192.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="scroll-smooth">
      <head>
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/assets/locket_official/fonts/SF-Pro-Rounded-Regular.woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/assets/locket_official/fonts/SF-Pro-Rounded-Semibold.woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/assets/locket_official/fonts/SF-Pro-Rounded-Bold.woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="lg-native-page bg-[#FFFBF1] text-[#1A1200] antialiased selection:bg-[#FFB800] selection:text-[#1A1200]">
        <Script src="/assets/locket-loader.js" strategy="afterInteractive" />
        {children}
      </body>
    </html>
  );
}
