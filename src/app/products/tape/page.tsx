import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import CTASection from "@/components/CTASection";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "粘着テープ",
  description:
    "包装用粘着テープ（和紙・クラフト・PEクロス・OPP・合成紙）・養生テープ・両面テープ・耐熱マスキングテープなど多種類を取り扱い。",
};

const sections = [
  {
    title: "包装用粘着テープ",
    items: [
      {
        name: "和紙テープ",
        use: "精密機器・電子部品の梱包、塗装マスキング",
        spec: "各種幅・長さ対応",
      },
      {
        name: "クラフトテープ",
        use: "段ボール箱の封緘・重量物の梱包",
        spec: "強粘着タイプあり",
      },
      {
        name: "PEクロステープ",
        use: "重梱包・結束・補強",
        spec: "縦横繊維入りで高強度",
      },
      {
        name: "OPPテープ",
        use: "軽量物の封緘・透明で内容確認可能",
        spec: "クリアタイプ・カラータイプあり",
      },
      {
        name: "合成紙テープ",
        use: "耐水・耐油性が必要な包装",
        spec: "印刷対応タイプあり",
      },
    ],
  },
  {
    title: "養生用粘着テープ",
    items: [
      {
        name: "養生テープ",
        use: "建築・内装工事時の養生・仮固定",
        spec: "糊残りしにくい弱粘着タイプ",
      },
    ],
  },
  {
    title: "両面粘着テープ",
    items: [
      {
        name: "一般用両面テープ",
        use: "紙・軽量物の接着・固定",
        spec: "各種幅対応",
      },
      {
        name: "床材固定用両面テープ",
        use: "フローリング・カーペット・タイルの固定",
        spec: "強粘着・耐摩耗タイプ",
      },
    ],
  },
  {
    title: "特殊粘着テープ",
    items: [
      {
        name: "耐熱マスキングテープ",
        use: "高温環境での塗装マスキング・溶接時の保護",
        spec: "耐熱温度150〜260℃対応",
      },
      {
        name: "断熱材固定テープ",
        use: "配管・ダクトの断熱材固定",
        spec: "アルミ箔基材タイプあり",
      },
      {
        name: "防塵マットテープ",
        use: "防塵マットの端部固定・床への貼り付け",
        spec: "強粘着タイプ",
      },
    ],
  },
  {
    title: "その他",
    items: [
      {
        name: "エステルクロステープ",
        use: "重量物梱包・結束・補強",
        spec: "高強度・耐水性",
      },
      {
        name: "パッチアップテープ",
        use: "シート・フィルムの補修・補強",
        spec: "透明・カラータイプあり",
      },
      {
        name: "テープ付き防汚シート",
        use: "工事現場・塗装時の養生・汚れ防止",
        spec: "PE素材・各種サイズ",
      },
      {
        name: "アルミテープ",
        use: "配管・ダクトのシーリング・断熱",
        spec: "耐熱・防湿・電磁シールド",
      },
      {
        name: "クリーンマット",
        use: "クリーンルーム・精密工場の埃除去",
        spec: "多層粘着タイプ",
      },
    ],
  },
];

export default function TapePage() {
  return (
    <>
      <div className="bg-[#F5F5F5] border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "取扱製品", href: "/products" },
              { label: "粘着テープ" },
            ]}
          />
        </div>
      </div>

      <section className="bg-[#1E3A5F] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">粘着テープ</h1>
          <p className="text-gray-300 max-w-2xl">
            包装用・養生用・両面・特殊テープなど、用途に応じた幅広いラインナップを取り揃えています。
            スペックや数量についてはお気軽にお問い合わせください。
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
                        <th className="text-left p-3 font-bold text-[#1E3A5F] border border-gray-200">
                          製品名
                        </th>
                        <th className="text-left p-3 font-bold text-[#1E3A5F] border border-gray-200">
                          主な用途
                        </th>
                        <th className="text-left p-3 font-bold text-[#1E3A5F] border border-gray-200">
                          仕様・特徴
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {section.items.map((item, i) => (
                        <tr
                          key={item.name}
                          className={i % 2 === 0 ? "bg-white" : "bg-[#F5F5F5]"}
                        >
                          <td className="p-3 font-medium border border-gray-200">
                            {item.name}
                          </td>
                          <td className="p-3 text-gray-600 border border-gray-200">
                            {item.use}
                          </td>
                          <td className="p-3 text-gray-600 border border-gray-200">
                            {item.spec}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <h2 className="text-lg font-bold text-[#1E3A5F] mb-6">
              関連カテゴリ
            </h2>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "フィルム・シート", href: "/products/film" },
                { label: "作業安全用品", href: "/products/safety" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="border border-[#1E3A5F] text-[#1E3A5F] text-sm px-4 py-2 rounded hover:bg-[#1E3A5F] hover:text-white transition-colors flex items-center gap-1"
                >
                  <ArrowLeft size={14} />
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
