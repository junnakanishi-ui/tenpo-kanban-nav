import type { Metadata } from "next"
import Script from "next/script"
import { preload } from "react-dom"
import { Analytics } from "@vercel/analytics/next"
import { JsonLd, ORGANIZATION_LD, WEBSITE_LD } from "@/components/seo/json-ld"
import { ClickTracker } from "@/components/analytics/click-tracker"
import { MobileStickyCta } from "@/components/site/mobile-sticky-cta"
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/seo"
import siteFont from "@/lib/site-font.json"
import "./fonts.css"
import "./globals.css"

const DEFAULT_TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`
const DEFAULT_DESCRIPTION =
  "プレート看板、アクリル看板、カルプ文字、チャンネル文字、突き出し看板、店頭幕、ウィンドウサインまで。看板選びに迷ったら、まずは30秒診断と概算見積もりから。製作のみも全国施工込みも対応。"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "ja_JP",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-touch-icon.png",
  },
}

export const viewport = {
  themeColor: "#0F2742",
  width: "device-width",
  initialScale: 1,
}

const GA_ID = process.env.NEXT_PUBLIC_GA_ID

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // どのページでも必ず使う書体なので、先に取りに行く
  preload(siteFont.first, { as: "font", type: "font/woff2", crossOrigin: "anonymous" })
  return (
    <html lang="ja" className="bg-background" data-scroll-behavior="smooth">
      <body className="font-sans antialiased text-foreground pb-20 md:pb-0">
        <JsonLd data={[ORGANIZATION_LD, WEBSITE_LD]} />
        {children}
        <MobileStickyCta />
        <ClickTracker />
        {process.env.NODE_ENV === "production" && <Analytics />}
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
