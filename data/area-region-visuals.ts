import type { Region } from "@/data/areas"
import type { VisualSlotId } from "@/lib/visual"

/** 地方ブロックごとの写真スロット（/area の地方ブロックと /area/[slug] の気候カードで共通） */
export const REGION_VISUAL_SLOTS: Record<Region, VisualSlotId> = {
  "北海道・東北": "area-region-hokkaido-tohoku",
  関東: "area-region-kanto",
  "中部・北陸": "area-region-chubu-hokuriku",
  関西: "area-region-kansai",
  "中国・四国": "area-region-chugoku-shikoku",
  "九州・沖縄": "area-region-kyushu-okinawa",
}
