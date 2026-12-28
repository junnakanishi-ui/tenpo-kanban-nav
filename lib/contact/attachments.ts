import { PHOTO_MAX_COUNT, PHOTO_MAX_TOTAL } from "./photo-limits"

export type MailAttachment = { filename: string; content: Buffer }

/** ファイルの先頭を見て、本当に写真・PDF かを確かめる（名前や申告された種類は信用しない） */
function extOf(b: Buffer): string | null {
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg"
  if (b.length > 8 && b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png"
  if (b.length > 12 && b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP") return "webp"
  if (b.length > 4 && b.toString("latin1", 0, 5) === "%PDF-") return "pdf"
  return null
}

/**
 * 届いた添付を、通知メールに付けられる形にする。
 * 決まりに合わないものは黙って捨てず、数を返す（メールの本文に書いて、担当者が気づけるようにする）。
 */
export async function toMailAttachments(files: File[]): Promise<{ attachments: MailAttachment[]; dropped: number }> {
  const attachments: MailAttachment[] = []
  let dropped = 0
  let total = 0
  for (const f of files) {
    if (attachments.length >= PHOTO_MAX_COUNT || total + f.size > PHOTO_MAX_TOTAL * 1.05) {
      dropped++
      continue
    }
    const content = Buffer.from(await f.arrayBuffer())
    const ext = extOf(content)
    if (!ext) {
      dropped++
      continue
    }
    total += content.length
    attachments.push({ filename: `photo-${attachments.length + 1}.${ext}`, content })
  }
  return { attachments, dropped }
}
