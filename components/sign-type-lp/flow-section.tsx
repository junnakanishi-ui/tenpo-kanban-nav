"use client";

import { useState } from "react";
import { FlowSteps } from "@/components/site/flow-steps";
import { SectionHeading } from "@/components/site/section-heading";

type FlowStep = {
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
  /** 番号の横に添える一言 */
  tag?: string;
};

const FULL_FLOW: FlowStep[] = [
  {
    imageSrc: "/images/sign-types/plate-sign/flow/flow-01-inquiry.jpg",
    imageAlt: "スマホでお問い合わせをしているシーン",
    title: "お問い合わせ",
    description: "電話・LINE・フォームからお気軽にどうぞ。お写真があれば添付ください。",
  },
  {
    imageSrc: "/images/sign-types/plate-sign/flow/flow-02-estimate.jpg",
    imageAlt: "見積書を作成しているシーン",
    title: "お見積もり",
    description: "概算見積もりをご提示。必要に応じて現地調査の上、本見積もりへ。",
    tag: "現地調査は無料",
  },
  {
    imageSrc: "/images/sign-types/plate-sign/flow/flow-03-payment.jpg",
    imageAlt: "スマホで決済確認をしているシーン",
    title: "ご入金",
    description: "金額にご納得いただけたら、お支払いをお願いします。",
  },
  {
    imageSrc: "/images/sign-types/plate-sign/flow/flow-04-design.jpg",
    imageAlt: "デザイナーがデザイン制作をしているシーン",
    title: "デザイン",
    description: "弊社デザイナーが制作。完成データを既にお持ちの場合は入稿もOK。",
    tag: "データの持ち込みもできます",
  },
  {
    imageSrc: "/images/sign-types/plate-sign/flow/flow-05-production.jpg",
    imageAlt: "看板工場で製作しているシーン",
    title: "製作",
    description: "自社工場で看板を製作。品質管理も万全。",
  },
  {
    imageSrc: "/images/sign-types/plate-sign/flow/flow-06-installation.jpg",
    imageAlt: "施工完了のシーン",
    title: "取り付け",
    description: "ご希望の日に合わせて伺います。休日や夜間の作業もご相談ください。",
    tag: "休日・夜間も相談できます",
  },
];

const PRODUCT_ONLY_FLOW: FlowStep[] = [
  {
    imageSrc: "/images/sign-types/plate-sign/flow/flow-01-inquiry.jpg",
    imageAlt: "スマホでお問い合わせをしているシーン",
    title: "お問い合わせ",
    description: "電話・LINE・フォームからお気軽にどうぞ。お写真があれば添付ください。",
  },
  {
    imageSrc: "/images/sign-types/plate-sign/flow/flow-02-estimate.jpg",
    imageAlt: "見積書を作成しているシーン",
    title: "お見積もり",
    description: "サイズ・仕様に応じて見積もりをご提示します。",
  },
  {
    imageSrc: "/images/sign-types/plate-sign/flow/flow-03-payment.jpg",
    imageAlt: "スマホで決済確認をしているシーン",
    title: "ご入金",
    description: "金額にご納得いただけたら、お支払いをお願いします。",
  },
  {
    imageSrc: "/images/sign-types/plate-sign/flow/flow-04-design.jpg",
    imageAlt: "デザイナーがデザイン制作をしているシーン",
    title: "デザイン",
    description: "弊社デザイナーが制作。完成データを既にお持ちの場合は入稿もOK。",
    tag: "データの持ち込みもできます",
  },
  {
    imageSrc: "/images/sign-types/plate-sign/flow/flow-product-05-delivery.jpg",
    imageAlt: "看板を梱包・配送しているシーン",
    title: "製作・納品",
    description: "自社工場で製作し、ご指定先へ配送。届いたらDIYで取付OK。",
  },
];

type TabKey = "full" | "product";

const TABS: { key: TabKey; label: string }[] = [
  { key: "full", label: "取り付けまで頼む" },
  { key: "product", label: "看板だけ作る" },
]

export default function FlowSection() {
  const [activeTab, setActiveTab] = useState<TabKey>("full")
  const steps = activeTab === "full" ? FULL_FLOW : PRODUCT_ONLY_FLOW

  return (
    <section aria-labelledby="flow-heading" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <SectionHeading
          id="flow-heading"
          title="お問い合わせから、看板が届くまで"
          lead="看板だけ作る場合は最短7営業日、取り付けまでの場合は10営業日ほどが目安です。お急ぎの方は、使いたい日を先に教えてください。"
          action={
            <div role="group" aria-label="流れの切り替え" className="inline-flex rounded-full bg-card p-1.5 ring-1 ring-border max-sm:flex">
              {TABS.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  aria-pressed={activeTab === t.key}
                  onClick={() => setActiveTab(t.key)}
                  className={`min-h-12 rounded-full px-5 text-base font-bold transition-colors max-sm:flex-1 max-sm:px-2 ${
                    activeTab === t.key ? "bg-primary text-primary-foreground" : "text-primary hover:bg-secondary"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          }
        />
        <FlowSteps
          key={activeTab}
          className="mt-8 md:mt-10"
          steps={steps.map((step) => ({
            title: step.title,
            desc: step.description,
            time: step.tag,
            img: { src: step.imageSrc, alt: step.imageAlt },
          }))}
        />
      </div>
    </section>
  )
}
