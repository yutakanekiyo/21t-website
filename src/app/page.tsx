import type { Metadata } from "next";
import Link from "next/link";
import {
  Package,
  Film,
  Container,
  Archive,
  HardHat,
  ArrowRight,
  CheckCircle,
  Phone,
  Building2,
  Workflow,
} from "lucide-react";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "有限会社21T企画 | 工業用包装資材の提案型販売",
  description:
    "製造業・物流業・建設業の現場を支える工業用包装資材の提案型販売。設立30年の実績で、神奈川県伊勢原市より全国対応。",
};

const productCategories = [
  {
    icon: Package,
    title: "粘着テープ",
    description: "包装用・養生用・両面・特殊テープなど幅広いラインナップ",
    href: "/products/tape",
  },
  {
    icon: Film,
    title: "フィルム・シート",
    description: "ストレッチフィルム・エアーマット・PPクロス・アルミラミネート",
    href: "/products/film",
  },
  {
    icon: Container,
    title: "缶・コンテナ・パレット",
    description: "18L缶・樹脂コンテナ・木製/樹脂パレット・ハンドリング機器",
    href: "/products/container",
  },
  {
    icon: Workflow,
    title: "コンベアベルト",
    description: "モジュールベルト・樹脂ベルト・耐熱250℃対応ベルト",
    href: "/products/conveyor",
  },
  {
    icon: Archive,
    title: "パレットラック",
    description: "フォークリフト対応・段あたり1〜4トン対応・オプション多数",
    href: "/products/rack",
  },
  {
    icon: HardHat,
    title: "作業安全用品",
    description: "革手袋・溶接手袋・安全靴（JIS T8101 S種合格品）",
    href: "/products/safety",
  },
];

const valueProps = [
  {
    title: "提案型販売",
    description:
      "単なる製品販売にとどまらず、現場の課題に合った最適な製品・仕様を提案します。",
  },
  {
    title: "豊富な取扱品目",
    description:
      "包装・搬送・安全用品まで、工業現場に必要な資材を幅広くワンストップで調達できます。",
  },
  {
    title: "設立30年の実績",
    description:
      "1996年の創業以来、製造業・物流業・建設業の現場を長年にわたり支えてきた実績があります。",
  },
  {
    title: "神奈川拠点の迅速対応",
    description:
      "神奈川県伊勢原市を拠点に、お見積もりから納品まで迅速に対応します。",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#1E3A5F] text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
              工業用包装資材の
              <br />
              提案型販売
              <span className="block text-[#E67E22] mt-2 text-2xl md:text-3xl">
                ― コスト低減と機能向上を
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed">
              製造業・物流業・建設業の現場を支える
              <br className="hidden md:block" />
              包装・搬送・安全資材をワンストップでご提供します。
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/products"
                className="bg-[#E67E22] hover:bg-[#ca6f1e] text-white font-bold px-8 py-4 rounded text-center transition-colors flex items-center justify-center gap-2"
              >
                取扱製品を見る
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/contact"
                className="border-2 border-white hover:bg-white hover:text-[#1E3A5F] text-white font-bold px-8 py-4 rounded text-center transition-colors"
              >
                お問い合わせ
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="bg-[#F5F5F5] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#1E3A5F] text-center mb-4">
            取扱製品
          </h2>
          <p className="text-center text-gray-600 mb-12">
            工業現場で必要な資材を幅広く取り扱っています
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {productCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.href}
                  href={cat.href}
                  className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow group border border-transparent hover:border-[#E67E22]"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-[#1E3A5F] text-white p-2 rounded">
                      <Icon size={22} />
                    </div>
                    <h3 className="font-bold text-[#1E3A5F] text-lg">
                      {cat.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {cat.description}
                  </p>
                  <div className="mt-4 flex items-center text-[#E67E22] text-sm font-medium gap-1 group-hover:gap-2 transition-all">
                    詳細を見る
                    <ArrowRight size={14} />
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 border-2 border-[#1E3A5F] text-[#1E3A5F] hover:bg-[#1E3A5F] hover:text-white font-bold px-8 py-3 rounded transition-colors"
            >
              取扱製品一覧へ
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#1E3A5F] text-center mb-12">
            選ばれる理由
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {valueProps.map((prop) => (
              <div key={prop.title} className="flex gap-4">
                <CheckCircle
                  size={24}
                  className="text-[#E67E22] flex-shrink-0 mt-0.5"
                />
                <div>
                  <h3 className="font-bold text-[#1E3A5F] text-lg mb-2">
                    {prop.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {prop.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="bg-[#F5F5F5] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#1E3A5F] text-center mb-12">
            その他事業
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href="/services/consulting"
              className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow border border-transparent hover:border-[#E67E22]"
            >
              <h3 className="font-bold text-[#1E3A5F] text-xl mb-3">
                コンサルティング事業
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                ISO認証取得支援・経営改革・人材育成研修を提供。技術士・主任審査員など専門家チームが対応します。
              </p>
              <span className="text-[#E67E22] text-sm font-medium flex items-center gap-1">
                詳細を見る <ArrowRight size={14} />
              </span>
            </Link>
            <Link
              href="/services/design"
              className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow border border-transparent hover:border-[#E67E22]"
            >
              <h3 className="font-bold text-[#1E3A5F] text-xl mb-3">
                設計・製作事業
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                アルミラミネート包装材・超硬合金刃物・産業用ゴム製品・看板の設計製作。品質向上・コスト削減を実現。
              </p>
              <span className="text-[#E67E22] text-sm font-medium flex items-center gap-1">
                詳細を見る <ArrowRight size={14} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Company Summary */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-[#F5F5F5] rounded-lg p-6 md:p-8">
            <div className="flex items-center gap-4">
              <Building2 size={40} className="text-[#1E3A5F]" />
              <div>
                <p className="font-bold text-[#1E3A5F] text-lg">
                  有限会社21T企画
                </p>
                <p className="text-sm text-gray-600">
                  1996年設立 / 神奈川県伊勢原市
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-[#1E3A5F]" />
                <a href="tel:0463-90-4756" className="hover:text-[#E67E22]">
                  0463-90-4756
                </a>
              </div>
              <div>設立：1996年9月</div>
              <div>従業員：7名</div>
            </div>
            <Link
              href="/company"
              className="text-sm font-medium text-[#1E3A5F] hover:text-[#E67E22] flex items-center gap-1 transition-colors"
            >
              会社概要を見る <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </>
  );
}
