import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import CTASection from "@/components/CTASection";
import Link from "next/link";

export const metadata: Metadata = {
  title: "コンベアベルト",
  description:
    "モジュールベルト・樹脂ベルト・耐熱ベルト（耐熱250℃以下、最小半径50mm）などを取り扱い。",
};

const sections = [
  {
    title: "モジュールベルト",
    description: "合成樹脂製のモジュールを連結したベルト。メンテナンス性・耐久性に優れ、食品・飲料工場に適しています。",
    items: [
      {
        name: "フラット型モジュールベルト",
        use: "食品・飲料・製造ラインの搬送",
        spec: "各種ピッチ・開口率対応",
      },
      {
        name: "ヒンジ型モジュールベルト",
        use: "重量物・包装品の搬送",
        spec: "高耐荷重タイプ",
      },
    ],
  },
  {
    title: "樹脂ベルト",
    description: "軽量で耐腐食性・耐薬品性に優れた樹脂素材のコンベアベルト。",
    items: [
      {
        name: "PU（ポリウレタン）ベルト",
        use: "食品工場・軽量物搬送",
        spec: "食品衛生対応、耐油・耐薬品性",
      },
      {
        name: "PVC（塩ビ）ベルト",
        use: "一般製造ライン・物流搬送",
        spec: "軽量・低コスト",
      },
    ],
  },
  {
    title: "耐熱ベルト",
    description: "高温環境でのコンベア搬送に対応。焼成炉・乾燥炉・溶接ラインなど過酷な条件下でも安定した搬送を実現します。",
    items: [
      {
        name: "耐熱ベルト（〜150℃）",
        use: "乾燥炉・低温焼成炉での搬送",
        spec: "耐熱温度150℃以下",
      },
      {
        name: "耐熱ベルト（〜250℃）",
        use: "高温焼成炉・溶接ライン搬送",
        spec: "耐熱温度250℃以下、最小半径50mm",
      },
    ],
  },
];

export default function ConveyorPage() {
  return (
    <>
      <div className="bg-[#F5F5F5] border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "取扱製品", href: "/products" },
              { label: "コンベアベルト" },
            ]}
          />
        </div>
      </div>

      <section className="bg-[#1E3A5F] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">コンベアベルト</h1>
          <p className="text-gray-300 max-w-2xl">
            モジュールベルト・樹脂ベルト・耐熱ベルトなど、搬送ラインの用途・環境に合わせた製品を取り扱っています。
            耐熱250℃以下、最小半径50mmに対応した高機能ベルトもご用意しています。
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
                { label: "缶・コンテナ・パレット", href: "/products/container" },
                { label: "パレットラック", href: "/products/rack" },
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
