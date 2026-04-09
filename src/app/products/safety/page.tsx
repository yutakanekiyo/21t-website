import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import CTASection from "@/components/CTASection";
import Link from "next/link";

export const metadata: Metadata = {
  title: "作業安全用品",
  description:
    "革手袋・溶接手袋・制電手袋・防塵手袋・安全靴（JIS T8101 S種合格品）などの作業安全用品を取り扱い。",
};

const gloves = [
  {
    name: "革手袋（土木建設・防災用）",
    use: "土木建設・防災・船舶作業",
    spec: "牛革製、JIS T8113準拠",
  },
  {
    name: "指長溶接用手袋",
    use: "溶接・高温作業",
    spec: "耐熱性革製、溶接作業対応",
  },
  {
    name: "制電手袋",
    use: "電子部品・精密機器の取り扱い",
    spec: "JIS T8108準拠、静電気防止",
  },
  {
    name: "防塵手袋",
    use: "クリーンルーム・精密加工",
    spec: "発塵少・フィット感良好",
  },
  {
    name: "綿手袋",
    use: "一般作業・軽作業",
    spec: "綿100%、各種サイズ",
  },
];

const shoes = [
  {
    name: "安全短靴",
    use: "一般工場・建設現場",
    spec: "JIS T8101 S種合格",
  },
  {
    name: "安全長編上靴",
    use: "建設・土木・農業現場",
    spec: "JIS T8101 S種合格",
  },
  {
    name: "安全半長靴",
    use: "土木・農業・水産現場",
    spec: "JIS T8101 S種合格",
  },
];

const jisTable = [
  { test: "引張強さ", standard: "1,500N以上" },
  { test: "衝撃試験（つま先）", standard: "1J以上" },
  { test: "踏抜試験（中底）", standard: "1,100N以上" },
  { test: "耐滑性", standard: "規定に適合" },
];

export default function SafetyPage() {
  return (
    <>
      <div className="bg-[#F5F5F5] border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "取扱製品", href: "/products" },
              { label: "作業安全用品" },
            ]}
          />
        </div>
      </div>

      <section className="bg-[#1E3A5F] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">作業安全用品</h1>
          <p className="text-gray-300 max-w-2xl">
            現場の安全を守る手袋・安全靴を取り揃えています。
            JIS規格適合品を中心に、用途・業種に合わせた製品をご提案します。
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Gloves */}
          <div className="mb-12">
            <h2 className="text-xl font-bold text-[#1E3A5F] border-b-2 border-[#E67E22] pb-2 mb-6">
              手袋
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-[#F5F5F5]">
                    <th className="text-left p-3 font-bold text-[#1E3A5F] border border-gray-200">製品名</th>
                    <th className="text-left p-3 font-bold text-[#1E3A5F] border border-gray-200">主な用途・対象業種</th>
                    <th className="text-left p-3 font-bold text-[#1E3A5F] border border-gray-200">仕様・規格</th>
                  </tr>
                </thead>
                <tbody>
                  {gloves.map((item, i) => (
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

          {/* Safety Shoes */}
          <div className="mb-12">
            <h2 className="text-xl font-bold text-[#1E3A5F] border-b-2 border-[#E67E22] pb-2 mb-6">
              安全靴
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-[#F5F5F5]">
                    <th className="text-left p-3 font-bold text-[#1E3A5F] border border-gray-200">製品名</th>
                    <th className="text-left p-3 font-bold text-[#1E3A5F] border border-gray-200">主な用途・現場</th>
                    <th className="text-left p-3 font-bold text-[#1E3A5F] border border-gray-200">規格</th>
                  </tr>
                </thead>
                <tbody>
                  {shoes.map((item, i) => (
                    <tr key={item.name} className={i % 2 === 0 ? "bg-white" : "bg-[#F5F5F5]"}>
                      <td className="p-3 font-medium border border-gray-200">{item.name}</td>
                      <td className="p-3 text-gray-600 border border-gray-200">{item.use}</td>
                      <td className="p-3 text-gray-600 border border-gray-200">
                        <span className="bg-[#1E3A5F] text-white text-xs px-2 py-0.5 rounded">
                          {item.spec}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* JIS Standards */}
          <div className="mb-12">
            <h2 className="text-xl font-bold text-[#1E3A5F] border-b-2 border-[#E67E22] pb-2 mb-6">
              JIS T8101 S種 主要試験基準
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-[#F5F5F5]">
                    <th className="text-left p-3 font-bold text-[#1E3A5F] border border-gray-200">試験項目</th>
                    <th className="text-left p-3 font-bold text-[#1E3A5F] border border-gray-200">基準値</th>
                  </tr>
                </thead>
                <tbody>
                  {jisTable.map((row, i) => (
                    <tr key={row.test} className={i % 2 === 0 ? "bg-white" : "bg-[#F5F5F5]"}>
                      <td className="p-3 font-medium border border-gray-200">{row.test}</td>
                      <td className="p-3 text-gray-600 border border-gray-200">{row.standard}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              ※上記は代表的な試験基準です。詳細はJIS T8101をご参照ください。
            </p>
          </div>

          <div className="mt-12">
            <h2 className="text-lg font-bold text-[#1E3A5F] mb-4">関連カテゴリ</h2>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "粘着テープ", href: "/products/tape" },
                { label: "フィルム・シート", href: "/products/film" },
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
