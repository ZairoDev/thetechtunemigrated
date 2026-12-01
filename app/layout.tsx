import type { Metadata, Viewport } from "next";
import BrkScripts from "@/components/BrkScripts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "The Tech Tune",
    template: "%s | The Tech Tune",
  },
  description: "themeforest, theme, html, template",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#2775FF",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-brk-skin="brk-blue.css">
      <head>
        <meta name="format-detection" content="telephone=no" />
        <link rel="stylesheet" href="/css/assets/bootstrap.css" id="brk-direction-bootstrap" />
        <link
          rel="stylesheet"
          href="https://use.fontawesome.com/releases/v5.5.0/css/all.css"
          integrity="sha384-B4dIYHKNBt8Bc12p+WXckhzcICo0wtJAoU8YZTY5qE0Id1GSseTk6S+L3BlXeVIU"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href="/css/skins/brk-blue.css" id="brk-skin-color" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/font-awesome@4.7.0/css/font-awesome.min.css"
        />
        <link rel="stylesheet" href="/css/skins/brk-base-color.css" id="brk-base-color" />
        <link rel="stylesheet" href="/css/assets/offsets.css" id="brk-direction-offsets" />
        <link rel="stylesheet" href="/css/assets/styles.min.css" id="brk-css-min" />
        <link rel="stylesheet" href="/vendor/revslider/css/settings.css" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="brk-bordered-theme" data-border="30">
        {children}
        <BrkScripts />
      </body>
    </html>
  );
}
