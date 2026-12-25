"use client";

import { useState } from "react";
import { FlowSteps } from "@/components/site/flow-steps";

type FlowStep = {
  number: number;
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
  tag?: {
    label: string;
    type: "highlight" | "info";
  };
  isFinal?: boolean;
};

const FULL_FLOW: FlowStep[] = [
  {
    number: 1,
    imageSrc: "/images/sign-types/plate-sign/flow/flow-01-inquiry.jpg",
    imageAlt: "スマホでお問い合わせをしているシーン",
    title: "お問い合わせ",
    description: "電話・LINE・フォームからお気軽にどうぞ。お写真があれば添付ください。",
  },
  {
    number: 2,
    imageSrc: "/images/sign-types/plate-sign/flow/flow-02-estimate.jpg",
    imageAlt: "見積書を作成しているシーン",
    title: "お見積もり",
    description: "概算見積もりをご提示。必要に応じて現地調査の上、本見積もりへ。",
    tag: { label: "現地調査(無料)あり", type: "info" },
  },
  {
    number: 3,
    imageSrc: "/images/sign-types/plate-sign/flow/flow-03-payment.jpg",
    imageAlt: "スマホで決済確認をしているシーン",
    title: "ご入金",
    description: "金額にご納得いただけたら、お支払いをお願いします。",
  },
  {
    number: 4,
    imageSrc: "/images/sign-types/plate-sign/flow/flow-04-design.jpg",
    imageAlt: "デザイナーがデザイン制作をしているシーン",
    title: "デザイン",
    description: "弊社デザイナーが制作。完成データを既にお持ちの場合は入稿もOK。",
    tag: { label: "入稿もOK", type: "info" },
  },
  {
    number: 5,
    imageSrc: "/images/sign-types/plate-sign/flow/flow-05-production.jpg",
    imageAlt: "看板工場で製作しているシーン",
    title: "製作",
    description: "自社工場で看板を製作。品質管理も万全。",
  },
  {
    number: 6,
    imageSrc: "/images/sign-types/plate-sign/flow/flow-06-installation.jpg",
    imageAlt: "施工完了のシーン",
    title: "施工",
    description: "ご希望日に合わせて施工。休日や夜間の作業もご相談OK。",
    tag: { label: "休日・夜間OK", type: "highlight" },
    isFinal: true,
  },
];

const PRODUCT_ONLY_FLOW: FlowStep[] = [
  {
    number: 1,
    imageSrc: "/images/sign-types/plate-sign/flow/flow-01-inquiry.jpg",
    imageAlt: "スマホでお問い合わせをしているシーン",
    title: "お問い合わせ",
    description: "電話・LINE・フォームからお気軽にどうぞ。お写真があれば添付ください。",
  },
  {
    number: 2,
    imageSrc: "/images/sign-types/plate-sign/flow/flow-02-estimate.jpg",
    imageAlt: "見積書を作成しているシーン",
    title: "お見積もり",
    description: "サイズ・仕様に応じて見積もりをご提示します。",
  },
  {
    number: 3,
    imageSrc: "/images/sign-types/plate-sign/flow/flow-03-payment.jpg",
    imageAlt: "スマホで決済確認をしているシーン",
    title: "ご入金",
    description: "金額にご納得いただけたら、お支払いをお願いします。",
  },
  {
    number: 4,
    imageSrc: "/images/sign-types/plate-sign/flow/flow-04-design.jpg",
    imageAlt: "デザイナーがデザイン制作をしているシーン",
    title: "デザイン",
    description: "弊社デザイナーが制作。完成データを既にお持ちの場合は入稿もOK。",
    tag: { label: "入稿もOK", type: "info" },
  },
  {
    number: 5,
    imageSrc: "/images/sign-types/plate-sign/flow/flow-product-05-delivery.jpg",
    imageAlt: "看板を梱包・配送しているシーン",
    title: "製作・納品",
    description: "自社工場で製作し、ご指定先へ配送。届いたらDIYで取付OK。",
    isFinal: true,
  },
];

type TabKey = "full" | "product";

function FlowStepTag({ tag }: { tag: NonNullable<FlowStep["tag"]> }) {
  if (tag.type === "highlight") {
    return (
      <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
        {tag.label}
      </span>
    );
  }
  return (
    <span className="inline-block rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary">
      {tag.label}
    </span>
  );
}

export default function FlowSection() {
  const [activeTab, setActiveTab] = useState<TabKey>("full");

  const currentFlow = activeTab === "full" ? FULL_FLOW : PRODUCT_ONLY_FLOW;

  return (
    <section className="bg-background">
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <div className="text-center">
          <p className="eyebrow">FLOW</p>
          <h2 className="mt-3 text-balance text-2xl font-black text-primary md:text-4xl">
            お問い合わせから納品・施工までの流れ
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            「製作+施工」と「製作のみ」、それぞれの流れをご紹介します。タブで切り替えてご覧ください。
          </p>
        </div>

        <div className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label="フロー切替"
            className="inline-flex gap-1 rounded-full border border-border bg-muted p-1.5"
          >
            <button
              role="tab"
              aria-selected={activeTab === "full"}
              onClick={() => setActiveTab("full")}
              className={
                activeTab === "full"
                  ? "rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-md transition-all"
                  : "rounded-full bg-transparent px-6 py-2.5 text-sm font-bold text-muted-foreground transition-all hover:text-primary"
              }
            >
              製作+施工
            </button>
            <button
              role="tab"
              aria-selected={activeTab === "product"}
              onClick={() => setActiveTab("product")}
              className={
                activeTab === "product"
                  ? "rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-md transition-all"
                  : "rounded-full bg-transparent px-6 py-2.5 text-sm font-bold text-muted-foreground transition-all hover:text-primary"
              }
            >
              製作のみ
            </button>
          </div>
        </div>

        <FlowSteps
          key={activeTab}
          className="mt-10"
          steps={currentFlow.map((step) => ({
            title: step.title,
            desc: step.description,
            img: { src: step.imageSrc, alt: step.imageAlt },
            extra: step.tag ? <FlowStepTag tag={step.tag} /> : undefined,
          }))}
        />

        <div className="mt-10 rounded-2xl bg-secondary px-5 py-5 md:px-6">
          <p className="text-sm leading-relaxed text-primary">
            <span className="font-bold">納期について:</span>{" "}
            製作のみは最短7営業日、施工含む場合は10営業日が目安です。お急ぎの場合もまずはご相談ください。
            <span className="font-bold">サイズ・個数によって変動</span>
            するため、詳細はお問い合わせ時にご案内します。
          </p>
        </div>
      </div>
    </section>
  );
}
