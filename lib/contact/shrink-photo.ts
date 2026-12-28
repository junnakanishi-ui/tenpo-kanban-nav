import { PHOTO_MAX_EDGE } from "./photo-limits"

async function decode(file: File): Promise<{ source: CanvasImageSource; width: number; height: number; done: () => void }> {
  if ("createImageBitmap" in window) {
    try {
      const bmp = await createImageBitmap(file, { imageOrientation: "from-image" })
      return { source: bmp, width: bmp.width, height: bmp.height, done: () => bmp.close() }
    } catch {
      // 対応していない形式・古いブラウザは <img> で読み直す
    }
  }
  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    return { source: img, width: img.naturalWidth, height: img.naturalHeight, done: () => URL.revokeObjectURL(url) }
  } catch (e) {
    URL.revokeObjectURL(url)
    throw e
  }
}

/**
 * スマホの写真（1枚3〜8MB）を、相談に十分な大きさ（長い辺1600px・JPEG）に縮めてから送る。
 * 送信が速くなり、サーバーの受け取り上限にも収まる。PDF はそのまま返す。
 */
export async function shrinkPhoto(file: File, maxEdge = PHOTO_MAX_EDGE, quality = 0.82): Promise<File> {
  if (file.type === "application/pdf") return file
  const img = await decode(file)
  try {
    const scale = Math.min(1, maxEdge / Math.max(img.width, img.height))
    const w = Math.max(1, Math.round(img.width * scale))
    const h = Math.max(1, Math.round(img.height * scale))
    const canvas = document.createElement("canvas")
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext("2d")
    if (!ctx) throw new Error("canvas")
    // 透明な部分のあるロゴ画像が真っ黒にならないように、先に白で塗る
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, w, h)
    ctx.drawImage(img.source, 0, 0, w, h)
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", quality))
    if (!blob) throw new Error("toBlob")
    const name = file.name.replace(/\.[^.]+$/, "") || "photo"
    return new File([blob], `${name}.jpg`, { type: "image/jpeg" })
  } finally {
    img.done()
  }
}
