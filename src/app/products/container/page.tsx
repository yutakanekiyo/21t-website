import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import CTASection from "@/components/CTASection";
import Link from "next/link";

export const metadata: Metadata = {
  title: "缶・コンテナ・パレット",
  description:
    "18L缶・変寸缶・樹脂コンテナ・木製/樹脂パレット・ハンドパレットトラック・ローリフトトラックなどを取り扱い。",
};

const sections = [
  {
    title: "缶",
    items: [
      {
        name: "18L缶（一斗缶）",
        use: "液体・粉体・固体の保管・輸送",
        spec: "スチール製、UN規格対応タイプあり",
      },
      {
        name: "変寸缶",
        use: "特殊サイズが必要な内容物の保管",
        spec: "各種容量・形状に対応",
      },
    ],
  },
  {
    title: "コンテナ",
    items: [
      {
        name: "折りたたみ樹脂コンテナ",
        use: "工場内の部品・製品の搬送・保管",
        spec: "積み重ね可能、各種カラー対応",
      },
      {
        name: "固定型樹脂コンテナ",
        use: "恒久保管・ラック収納用",
        spec: "高耐久、各種サイズ対応",
      },
    ],
  },
  {
    title: "パレット",
    items: [
      {
        name: "木製パレット",
        use: "フォークリフト搬送・物流輸送",
        spec: "1100×1100mm標準サイズ、耐荷重1〜3トン",
      },
      {
        name: "樹脂パレット",
        use: "食品・医薬品工場・クリーンルーム",
        spec: "衛生的、軽量、各種サイズ対応",
      },
    ],
  },
  {
    title: "ハンドリング機器",
    items: [
      {
        name: "ハンドパレットトラック",
        use: "パレット荷物の水平移動",
        spec: "耐荷重2〜3トン、フォーク長さ各種",
      },
      {
        name: "ハンドトラック（台車）",
        use: "荷物の運搬・移動",
        spec: "各種タイプ・耐荷重対応",
      },
      {
        name: "ローリフトトラック（電動）",
        use: "パレット荷物の電動搬送",
        spec: "電動式、耐荷重2〜3トン",
      },
    ],
  },
];

export default function ContainerPage() {
  return (
    <>
      <div className="bg-[#F5F5F5] border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "取扱製品", href: "/products" },
              { label: "缶・コンテナ・パレット" },
            ]}
          />
        </div>
      </div>

      <section className="bg-[#1E3A5F] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">缶・コンテナ・パレット</h1>
          <p className="text-gray-300 max-w-2xl">
            工場・倉庫での保管・搬送に必要な缶・コンテナ・パレット・ハンドリング機器を幅広く取り扱っています。
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-xl font-bold text-[#1E3A5F] border-b-2 border-[#E67E22] pb-2 mb-6">
                  {section.title}
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-[#F5F5F5]">
                        <th className="text-left p-3 font-bold text-[#1E3A5F] border border-gray-200">製品名</th>
                        <th className="text-left p-3 font-bold text-[#1E3A5F] border border-gray-200">主な用途</th>
                        <th className="text-left p-3 font-bold text-[#1E3A5F] border border-gray-200">仕様・特徴</th>
                      </tr>
                    </thead>
                    <tbody>
                      {section.items.map((item, i) => (
                        <tr key={item.name} className={i % 2 === 0 ? "bg-white" : "bg-[#F5F5F5]"}>
                          <td className="p-3 font-medium border border-gray-200">{item.name}</td>
                          <td className="p-3 text-gray-600 border border-gray-200">{item.use}</td>
                          <td className="p-3 text-gray-600 border border-gray-200">{item.spec}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <h2 className="text-lg font-bold text-[#1E3A5F] mb-4">関連カテゴリ</h2>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "パレットラック", href: "/products/rack" },
                { label: "コンベアベルト", href: "/products/conveyor" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="border border-[#1E3A5F] text-[#1E3A5F] text-sm px-4 py-2 rounded hover:bg-[#1E3A5F] hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
