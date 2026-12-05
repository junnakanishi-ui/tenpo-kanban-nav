"use client"

import { useEffect } from "react"
import { trackEvent } from "@/lib/analytics"

/** 送信完了ページ到達をコンバージョンとして計測する */
export function ThanksTracker() {
  useEffect(() => {
    trackEvent("contact_complete")
  }, [])
  return null
}
