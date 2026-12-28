import { FaqSection as SharedFaqSection, type FaqItem } from "@/components/site/faq-list"
import { withCommonFaqs } from "@/data/common-faqs"

const STAINLESS_FAQS: FaqItem[] = [
  {
    id: "outdoor-rust",
    question: "屋外でも錆びませんか？",
    answer:
      "SUS304は耐食性に優れさびにくく、屋外サインに適しています。沿岸部など環境により表面処理のご相談も可能です。",
  },
  {
    id: "tape-outdoor",
    question: "両面テープで屋外設置はできますか？",
    answer:
      "落下リスクがあるため屋外・大型・重量物には不向きです。屋外はボルト出しを推奨します。両面テープは屋内のロゴ掲示やガラス面など、穴あけが難しい場所に適しています。",
  },
  {
    id: "finish-price",
    question: "一番安い仕上げ・高い仕上げは？",
    answer:
      "最も安価はヘアライン、最も高級はチタンゴールドです。鏡面・塗装はその中間です。",
  },
  {
    id: "min-size",
    question: "製作できる最小サイズ・文字幅は？",
    answer:
      "文字の高さは1.5cm以上、いちばん細い線は2mm以上（ボルト出しは3.4mm以上）が目安です。書体により変わります。",
  },
  {
    id: "no-logo-data",
    question: "ロゴデータがありませんが作れますか？",
    answer:
      "文字情報やイメージからのデザイン相談・製作が可能です。データがなくてもお気軽にご相談ください。",
  },
  {
    id: "maintenance",
    question: "お手入れ方法は？",
    answer:
      "ヘアライン・鏡面はアルコールでの拭き掃除、塗装・チタンゴールドは空拭きが推奨です。",
  },
]

export function FaqSection() {
  return <SharedFaqSection items={withCommonFaqs(STAINLESS_FAQS, ["design", "measure", "payment", "warranty"])} title="ステンレス切文字の、よくあるご質問" location="lp-faq:stainless-letter" />
}
