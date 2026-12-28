"use client"

import NextLink from "next/link"
import { useState, type ComponentProps } from "react"

/**
 * サイト内リンクは next/link ではなく、必ずこれを使う。
 * next/link のままだと、画面に入ったリンク先をすべて先読みして、1ページ見るだけで200回以上の通信が起きる
 * （スマホの通信量の無駄になり、Vercel のアクセス対策にも引っかかりやすい）。
 * ここでは、指やマウスがリンクに触れたときにだけ、そのリンク先を先読みする。
 */
export default function Link({ prefetch, onPointerEnter, onFocus, ...props }: ComponentProps<typeof NextLink>) {
  const [touched, setTouched] = useState(false)
  return (
    <NextLink
      {...props}
      prefetch={prefetch ?? (touched ? null : false)}
      onPointerEnter={(e) => {
        setTouched(true)
        onPointerEnter?.(e)
      }}
      onFocus={(e) => {
        setTouched(true)
        onFocus?.(e)
      }}
    />
  )
}
