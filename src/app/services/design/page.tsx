import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import CTASection from "@/components/CTASection";
import { Wrench } from "lucide-react";

export const metadata: Metadata = {
  title: "設計・製作事業",
  description:
    "アルミラミネート包装材・超硬合金刃物・産業用ゴム製品・金型・看板の設計製作。品質向上・コスト削減・環境改善に役立つ物品を製作します。",
};

const products = [
  {
    title: "アルミラミネート包装材の設計",
    description:
      "ドラム缶・ペール缶・円筒形製品向けの防湿・防錆アルミラミネート包装材を設計・製作。内容物の長期保護に貢献します。",
  },
  {
    title: "超硬合金刃物の設計・製作",
    description:
      "高精度加工・長寿命を実現する超硬合金製刃物を設計・製作。切断・打ち抜き・成形など各種加工に対応します。",
  },
  {
    title: "超硬合金パンチ・ダイの設計・製作",
    description:
      "プレス・打ち抜き加工用の高精度パンチ・ダイを設計・製作。精密加工・高精度公差に対応します。",
  },
  {
    title: "産業用ゴム製品・金型の設計・製作",
    description:
      "各種産業用ゴム製品および製造用金型の設計・製作。耐薬品性・耐熱性・耐摩耗性など用途に合わせた素材を選定します。",
  },
  {
    title: "看板製作",
    description:
      "不動産開発用・自動車関連・事務所店舗用・工場内「目で見る管理」ツールなど、各種サイン・標識・表示物を製作します。",
  },
];

export default function DesignPage() {
  return (
    <>
      <div className="bg-[#F5F5F5] border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "事業内容", href: "/services/consulting" },
              { label: "設計・製作事業" },
            ]}
          />
        </div>
      </div>

      <section className="bg-[#1E3A5F] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">設計・製作事業</h1>
          <p className="text-gray-300 max-w-2xl">
            「品質向上、コスト削減、環境改善に役立つ物品の設計・製作」をコンセプトに、
            アルミラミネート包装材・超硬合金刃物・産業用ゴム製品・看板など幅広く対応しています。
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#1E3A5F] mb-8">取扱品目</h2>
          <div className="space-y-6">
            {products.map((product) => (
              <div
                key={product.title}
                className="border border-gray-200 rounded-lg p-6 flex gap-4"
              >
                <div className="bg-[#1E3A5F] text-white p-2 rounded flex-shrink-0 h-fit">
                  <Wrench size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-[#1E3A5F] text-lg mb-2">
                    {product.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-[#F5F5F5] rounded-lg p-6">
            <h2 className="text-lg font-bold text-[#1E3A5F] mb-3">
              ご相談・お見積もり
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              設計・製作のご依頼・お見積もりはお問い合わせフォームまたはお電話にてお気軽にご相談ください。
              図面・仕様書をご用意いただけますとよりスムーズにご対応できます。
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
