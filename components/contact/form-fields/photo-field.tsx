'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { Camera, FileText, Plus, X } from 'lucide-react'
import { PHOTO_ACCEPT, PHOTO_MAX_COUNT, PHOTO_MAX_TOTAL } from '@/lib/contact/photo-limits'
import { shrinkPhoto } from '@/lib/contact/shrink-photo'

export type AttachedPhoto = { id: string; file: File; url: string | null }

type Props = {
  photos: AttachedPhoto[]
  onChange: (next: AttachedPhoto[]) => void
}

/** お店の写真の添付欄。選んだ写真は、その場で軽くしてから一覧に出す */
export function PhotoField({ photos, onChange }: Props) {
  const inputId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState<string | null>(null)
  const [dragging, setDragging] = useState(false)

  // 画面を離れるときに、プレビュー用の一時URLを片付ける
  const latest = useRef(photos)
  latest.current = photos
  useEffect(() => () => latest.current.forEach((p) => p.url && URL.revokeObjectURL(p.url)), [])

  const add = async (files: FileList | null) => {
    if (!files || files.length === 0) return
    setBusy(true)
    setNote(null)
    const next = [...photos]
    const notes: string[] = []
    for (const file of Array.from(files)) {
      if (next.length >= PHOTO_MAX_COUNT) {
        notes.push(`添付できるのは${PHOTO_MAX_COUNT}枚までです。残りはLINEで送っていただけます。`)
        break
      }
      const readable = file.type.startsWith('image/') || file.type === 'application/pdf'
      if (!readable) {
        notes.push(`「${file.name}」は添付できませんでした。写真かPDFを選んでください。`)
        continue
      }
      try {
        const total = next.reduce((n, p) => n + p.file.size, 0)
        let small = await shrinkPhoto(file)
        // 合計が上限を超えるときは、もう一段小さくしてみる
        if (total + small.size > PHOTO_MAX_TOTAL) small = await shrinkPhoto(file, 1100, 0.7)
        if (total + small.size > PHOTO_MAX_TOTAL) {
          notes.push(`「${file.name}」は大きすぎて添付できませんでした。LINEかギガファイル便で送ってください。`)
          continue
        }
        next.push({
          id: `${Date.now()}-${next.length}`,
          file: small,
          url: small.type === 'application/pdf' ? null : URL.createObjectURL(small),
        })
      } catch {
        notes.push(`「${file.name}」を読み込めませんでした。LINEで送っていただけます。`)
      }
    }
    onChange(next)
    setNote(notes.length ? notes.join('\n') : null)
    setBusy(false)
    if (inputRef.current) inputRef.current.value = ''
  }

  const remove = (id: string) => {
    const target = photos.find((p) => p.id === id)
    if (target?.url) URL.revokeObjectURL(target.url)
    onChange(photos.filter((p) => p.id !== id))
    setNote(null)
  }

  const full = photos.length >= PHOTO_MAX_COUNT

  return (
    <div>
      <p className="text-base font-bold text-primary">お店の写真</p>
      <p className="mt-1 text-[15px] leading-relaxed text-foreground">
        看板を付けたい場所の写真があると、金額がぐっと正確になります。手描きのメモやロゴの画像でも大丈夫です。
      </p>
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={PHOTO_ACCEPT}
        multiple
        disabled={full || busy}
        onChange={(e) => void add(e.target.files)}
        className="peer sr-only"
      />
      {photos.length === 0 ? (
        <label
          htmlFor={inputId}
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragging(false)
            void add(e.dataTransfer.files)
          }}
          className={`mt-3 flex min-h-[7.5rem] cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-4 py-6 text-center transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2 ${
            dragging ? 'border-accent bg-accent/10' : 'border-primary/35 bg-secondary/60 hover:bg-secondary'
          }`}
        >
          <span className="inline-flex items-center gap-2 text-lg font-black text-primary">
            <Camera className="h-6 w-6 text-accent" aria-hidden="true" />
            {busy ? '写真を読み込んでいます…' : '写真を選ぶ・撮る'}
          </span>
          <span className="text-[15px] text-foreground">{PHOTO_MAX_COUNT}枚まで。無くても送れます</span>
        </label>
      ) : (
        <ul className="mt-3 grid grid-cols-3 gap-2.5 sm:gap-3">
          {photos.map((p, i) => (
            <li key={p.id} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted ring-1 ring-border">
              {p.url ? (
                // eslint-disable-next-line @next/next/no-img-element -- 端末の中の画像をそのまま表示する
                <img src={p.url} alt={`添付した写真 ${i + 1}`} className="h-full w-full object-cover" />
              ) : (
                <span className="flex h-full flex-col items-center justify-center gap-1 px-2 text-center text-sm font-bold text-primary">
                  <FileText className="h-6 w-6" aria-hidden="true" />
                  <span className="line-clamp-2 break-all">{p.file.name}</span>
                </span>
              )}
              <button
                type="button"
                onClick={() => remove(p.id)}
                aria-label={`写真 ${i + 1} を取り消す`}
                className="absolute right-1 top-1 flex h-9 w-9 items-center justify-center rounded-full bg-primary/85 text-primary-foreground hover:bg-primary"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </li>
          ))}
          {!full && (
            <li>
              <label
                htmlFor={inputId}
                className="flex aspect-[4/3] cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-primary/35 bg-secondary/60 text-sm font-bold text-primary hover:bg-secondary"
              >
                <Plus className="h-6 w-6 text-accent" aria-hidden="true" />
                {busy ? '読み込み中' : '追加する'}
              </label>
            </li>
          )}
        </ul>
      )}
      {note && (
        <p role="status" className="mt-2 whitespace-pre-line text-[15px] font-bold leading-relaxed text-red-700">
          {note}
        </p>
      )}
    </div>
  )
}
