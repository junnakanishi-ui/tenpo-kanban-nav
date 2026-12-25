import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import { visual } from "@/lib/visual";
import { Jp } from "@/components/site/jp"

type Scene = {
  image: { src: string; alt: string };
  badgeType: "ok" | "maybe" | "pro";
  badgeLabel: string;
  title: string;
  description: string;
};

const DIY_SCENES: Scene[] = [
  {
    image: {
      src: "/images/sign-types/plate-sign/construction/scene-01-indoor-solo.jpg",
      alt: "サロンの店内で1人で小型看板を両面テープで貼り付けるスタッフ",
    },
    badgeType: "ok",
    badgeLabel: "DIY OK",
    title: "1人で取付、屋内、両面テープ",
    description:
      "サロンの店内サイン・オフィスの社名プレートなど、小型(〜600×450)・屋内なら強力両面テープで簡単に設置できます。",
  },
  {
    image: visual("lp-plate-diy-outdoor-pair"),
    badgeType: "ok",
    badgeLabel: "DIY OK",
    title: "2人で取付、屋外、低所(〜2m)",
    description:
      "中型(〜1200×600)で手の届く高さなら、1人が支えて1人が電動ドリルでビス止めするだけ。",
  },
  {
    image: visual("lp-plate-diy-large-team"),
    badgeType: "maybe",
    badgeLabel: "人数次第でOK",
    title: "3人以上で取付、サブロク版まで",
    description:
      "大型(〜1820×910)は持つ人と打つ人で役割分担。スタッフ3人いれば取付可能です。",
  },
  {
    image: {
      src: "/images/sign-types/plate-sign/construction/scene-04-high-pro.jpg",
      alt: "高所作業車から職人が照明付き看板を取付ける施工現場",
    },
    badgeType: "pro",
    badgeLabel: "施工依頼推奨",
    title: "高所・照明組合せ・大型は要相談",
    description:
      "2階以上・看板照明併設・電気工事が必要な現場は、落下リスク回避のためプロにお任せください。",
  },
];

const TRUST_ITEMS = [
  {
    title: "全国対応",
    label: "北海道〜沖縄",
  },
  {
    title: "大手実績多数",
    label: "有名チェーン店の看板も担当",
  },
  {
    title: "比較見積無料",
    label: "製作のみ/製作+施工どちらも",
  },
];

function SceneBadge({ scene }: { scene: Scene }) {
  const styles = {
    ok: "bg-green-700 text-white",
    maybe: "bg-accent text-accent-foreground",
    pro: "bg-red-600 text-white",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[12px] font-bold ${styles[scene.badgeType]}`}
    >
      {scene.badgeLabel}
    </span>
  );
}

export default function ConstructionSection() {
  const drillPhoto = visual("lp-plate-drill-hole");
  const supportPhoto = visual("lp-plate-fullsupport");
  return (
    <section
      id="construction"
      aria-labelledby="construction-heading"
      className="bg-background"
    >
      <div className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-24">
        <div className="text-center">
          <p className="eyebrow">
            CONSTRUCTION
          </p>
          <h2
            id="construction-heading"
            className="mt-3 text-balance text-2xl font-black text-primary md:text-4xl"
          >
            <Jp>自分でつけられそうなら、
            <br className="hidden md:block" />
            製作だけでもOK。</Jp>
          </h2>
          <p className="mx-auto mt-4 max-w-3xl leading-relaxed text-muted-foreground">
            弊社では
            <span className="font-bold text-primary">穴あけ加工までやってお届け</span>
            するので、届いたら電動ドリルで壁にビスを打つだけ。サイズや設置場所によっては、ご自身で取付けて
            <span className="font-bold text-primary">製作費だけで済ませる選択肢</span>
            もあります。
            <br className="hidden md:block" />
            高所や大型サイズ、看板照明との組合せなどの難しい現場は、
            <span className="font-bold text-primary">全国どこでも施工対応</span>
            しますのでご安心ください。
          </p>
        </div>

        <div className="mt-12 md:mt-16">
          <div className="text-center">
            <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-[12px] font-bold tracking-widest text-accent">
              SELF CHECK
            </span>
            <h3 className="mt-3 text-xl font-extrabold text-primary md:text-2xl">
              <Jp>こんな状況なら、自分で取付けOK</Jp>
            </h3>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              下のシーンを見比べて、「これならいけそう」と思えれば製作のみのご依頼で十分です。
            </p>
          </div>

          <div className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2">
            {DIY_SCENES.map((scene, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-2xl bg-card ring-1 ring-border transition-all hover:-translate-y-0.5 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] bg-muted">
                  <Image
                    src={scene.image.src}
                    alt={scene.image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 md:p-6">
                  <SceneBadge scene={scene} />
                  <p className="mt-3 text-base font-bold leading-snug text-primary md:text-lg">
                    {scene.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {scene.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-8 flex max-w-5xl flex-col gap-5 overflow-hidden rounded-2xl bg-secondary sm:flex-row sm:items-center">
          <div className="relative aspect-[4/3] w-full shrink-0 bg-muted sm:w-56 md:w-72">
            <Image
              src={drillPhoto.src}
              alt={drillPhoto.alt}
              fill
              sizes="(min-width: 768px) 288px, (min-width: 640px) 224px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex-1 px-6 pb-6 sm:py-5 sm:pl-0 sm:pr-7">
            <h4 className="text-base font-extrabold text-primary md:text-lg">
              <Jp>取付がもっとラクになる「穴あけ加工」</Jp>
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              看板の四隅などに、ビス留め用の穴をあらかじめ加工してお届け。届いたあとは、穴に合わせて電動ドリルで壁にビスを打つだけ。位置を測る手間もありません。
            </p>
            <span className="mt-2 inline-block rounded-md bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
              穴あけ加工 +800円
            </span>
          </div>
        </div>

        <div className="mt-10 grid overflow-hidden rounded-3xl bg-primary text-primary-foreground lg:grid-cols-[1.4fr_1fr]">
          <div className="relative aspect-[16/10] bg-muted lg:order-2 lg:aspect-auto lg:min-h-full">
            <Image
              src={supportPhoto.src}
              alt={supportPhoto.alt}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="px-6 py-10 md:px-10 md:py-12">
            <p className="eyebrow">
              FULL SUPPORT
            </p>
            <h3 className="mt-2 text-balance text-xl font-black md:text-2xl">
              <Jp>難しそうなら、施工までお任せください。</Jp>
            </h3>
            <p className="mt-3 leading-relaxed text-primary-foreground/90">
              落下リスクや電気工事のリスクは絶対に避けたいもの。
              <br className="hidden md:block" />
              弊社は<span className="font-bold">全国どこでも施工対応</span>
              、誰もが知る大手チェーン店の看板も多数手掛けてきました。
            </p>

            <dl className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {TRUST_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl bg-white/10 px-4 py-4 ring-1 ring-white/15"
                >
                  <dt className="text-lg font-black text-accent">{item.title}</dt>
                  <dd className="mt-1 text-xs leading-relaxed text-primary-foreground/90">
                    {item.label}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-accent-foreground shadow-md shadow-accent/30 transition-transform hover:-translate-y-0.5"
              >
                無料で見積もり相談
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
              </a>
              <a
                href="tel:0522657603"
                className="inline-flex items-center gap-2 rounded-full bg-transparent px-6 py-3.5 text-sm font-bold text-primary-foreground ring-1.5 ring-primary-foreground/50 transition-colors hover:bg-white/10"
              >
                <Phone className="h-4 w-4" strokeWidth={2.5} />
                電話で相談する
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
