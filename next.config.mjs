import fs from "node:fs"
import { IMAGE_DIR, IMAGE_WIDTHS } from "./lib/image-widths.mjs"

/**
 * 軽い画像がそろっているか（scripts/build-images.mjs が最後に置く印）。
 * 無いとき（開発中や、作れなかったとき）は、元の写真をそのまま出す。
 */
function readyImages() {
  try {
    return JSON.parse(fs.readFileSync(new URL(`./public/${IMAGE_DIR}/ready.json`, import.meta.url), "utf8"))
  } catch {
    return null
  }
}
const ready = process.env.NODE_ENV === "production" ? readyImages() : null

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: ready
    ? {
        loader: "custom",
        loaderFile: "./lib/image-loader.ts",
        imageSizes: IMAGE_WIDTHS.slice(0, 1),
        deviceSizes: IMAGE_WIDTHS.slice(1),
      }
    : { unoptimized: true },
  env: ready ? { NEXT_PUBLIC_IMAGE_VERSION: ready.version } : {},
  async headers() {
    return [
      {
        // 写真が変わると ?v= も変わるので、長く取っておいてよい
        source: `/${IMAGE_DIR}/:path*`,
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // 書体はファイル名に中身のしるしが入っている（scripts/fonts/make.py）
        source: "/fonts/:file(.*\\.woff2)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ]
  },
}

export default nextConfig
