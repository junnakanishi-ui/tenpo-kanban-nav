import { IMAGE_DIR } from "./image-widths.mjs"

/**
 * 写真の場所を、画面の大きさに合った軽い画像に読みかえる。
 * 画像は公開のときに scripts/build-images.mjs が作る。作れなかったときは next.config.mjs がこの読みかえを使わない。
 */
export default function imageLoader({ src, width }: { src: string; width: number }): string {
  if (!src.startsWith("/images/")) return src
  return `/${IMAGE_DIR}/${width}${src.slice("/images".length)}.webp?v=${process.env.NEXT_PUBLIC_IMAGE_VERSION ?? ""}`
}
