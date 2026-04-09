import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import CTASection from "@/components/CTASection";
import Link from "next/link";

export const metadata: Metadata = {
  title: "フィルム・シート",
  description:
    "ストレッチフィルム・エアーマット・PPクロス・PPバンド・アルミラミネート包装材などを取り扱い。",
};

const sections = [
  {
    title: "ストレッチフィルム",
    description:
      "パレット積み荷の固定・結束に使用する伸縮性フィルム。手巻き・機械巻きタイプあり。",
    items: [
      {
        name: "手巻きストレッチフィルム",
        use: "パレット積み荷の手作業固定",
        spec: "幅300〜500mm、厚さ15〜25μm",
      },
      {
        name: "機械用ストレッチフィルム",
        use: "自動ストレッチ包装機対応",
        spec: "各種規格対応",
      },
    ],
  },
  {
    title: "エアーマット",
    description: "精密機器・ガラス製品・食器類などの緩衝材。",
    items: [
      {
        name: "エアーマット（気泡緩衝材）",
        use: "精密機器・割れ物の梱包緩衝",
        spec: "各種気泡サイズ・シートロール対応",
      },
    ],
  },
  {
    title: "PPクロス",
    description: "長期保護・屋外養生に適したポリプロピレン製クロス素材。",
    items: [
      {
        name: "PPクロス（標準タイプ）",
        use: "機械・設備・資材の養生・保護",
        spec: "各種サイズ対応",
      },
      {
        name: "PPクロス（ラミネートタイプ）",
        use: "長期保護・防水性が必要な用途",
        spec: "両面ラミネート加工、耐水・耐候性向上",
      },
    ],
  },
  {
    title: "PPバンド",
    description: "梱包・結束用ポリプロピレン製バンド。",
    items: [
      {
        name: "PPバンド",
        use: "段ボール箱・パレット積み荷の結束",
        spec: "幅9〜19mm、各種強度対応",
      },
    ],
  },
  {
    title: "アルミラミネート包装材",
    description: "防湿・防錆・長期保存が必要な製品の包装に適したアルミラミネート素材。",
    items: [
      {
        name: "ドラム缶用アルミラミネート袋",
        use: "ドラム缶内の液体・粉体の防湿保護",
        spec: "各種ドラム缶サイズ対応",
      },
      {
        name: "ペール缶用アルミラミネート袋",
        use: "ペール缶内容物の防湿・防錆保護",
        spec: "各種ペール缶サイズ対応",
      },
      {
        name: "円筒用アルミラミネート袋",
        use: "円筒形製品の長期保護・防湿",
        spec: "オーダーサイズ対応",
      },
    ],
  },
];

export default function FilmPage() {
  return (
    <>
      <div className="bg-[#F5F5F5] border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "取扱製品", href: "/products" },
              { label: "フィルム・シート" },
            ]}
          />
        </div>
      </div>

      <section className="bg-[#1E3A5F] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">フィルム・シート</h1>
          <p className="text-gray-300 max-w-2xl">
            ストレッチフィルム・エアーマット・PPクロス・PPバンド・アルミラミネート包装材など、
            包装・保護・結束に必要な素材を幅広く取り扱っています。
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-xl font-bold text-[#1E3A5F] border-b-2 border-[#E67E22] pb-2 mb-2">
                  {section.title}
                </h2>
                <p className="text-sm text-gray-600 mb-4">{section.description}</p>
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
                { label: "粘着テープ", href: "/products/tape" },
                { label: "缶・コンテナ・パレット", href: "/products/container" },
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
