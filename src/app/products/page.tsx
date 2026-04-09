import type { Metadata } from "next";
import Link from "next/link";
import {
  Package,
  Film,
  Container,
  Archive,
  HardHat,
  ArrowRight,
  Workflow,
} from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "取扱製品",
  description:
    "工業用包装資材の取扱製品一覧。粘着テープ・フィルム・コンベアベルト・パレットラック・作業安全用品など幅広く取り扱っています。",
};

const categories = [
  {
    icon: Package,
    title: "粘着テープ",
    description:
      "包装用粘着テープ（和紙・クラフト・OPP等）・養生テープ・両面テープ・耐熱マスキングテープなど。",
    href: "/products/tape",
  },
  {
    icon: Film,
    title: "フィルム・シート",
    description:
      "ストレッチフィルム・エアーマット・PPクロス・PPバンド・アルミラミネート包装材など。",
    href: "/products/film",
  },
  {
    icon: Container,
    title: "缶・コンテナ・パレット",
    description:
      "18L缶・変寸缶・樹脂コンテナ・木製/樹脂パレット・ハンドパレットトラックなど。",
    href: "/products/container",
  },
  {
    icon: Workflow,
    title: "コンベアベルト",
    description:
      "モジュールベルト・樹脂ベルト・耐熱ベルト（耐熱250℃以下）。最小半径50mmまで対応。",
    href: "/products/conveyor",
  },
  {
    icon: Archive,
    title: "パレットラック",
    description:
      "フォークリフト対応パレットラック。段あたり1〜4トン対応。スライドテーブル・ワゴンオプションあり。",
    href: "/products/rack",
  },
  {
    icon: HardHat,
    title: "作業安全用品",
    description:
      "革手袋・溶接手袋・制電手袋・防塵手袋。安全靴（JIS T8101 S種合格品）など。",
    href: "/products/safety",
  },
];

export default function ProductsPage() {
  return (
    <>
      <div className="bg-[#F5F5F5] border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "取扱製品" }]} />
        </div>
      </div>

      <section className="bg-[#1E3A5F] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">取扱製品</h1>
          <p className="text-gray-300 max-w-2xl">
            工業現場に必要な包装・搬送・安全資材を幅広く取り揃えています。
            お探しの製品が見つからない場合もお気軽にお問い合わせください。
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.href}
                  href={cat.href}
                  className="border border-gray-200 rounded-lg p-6 hover:border-[#E67E22] hover:shadow-md transition-all group"
                >
                  <div className="bg-[#1E3A5F] text-white p-3 rounded inline-block mb-4">
                    <Icon size={28} />
                  </div>
                  <h2 className="text-xl font-bold text-[#1E3A5F] mb-3">
                    {cat.title}
                  </h2>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    {cat.description}
                  </p>
                  <span className="text-[#E67E22] text-sm font-medium flex items-center gap-1">
                    詳細を見る <ArrowRight size={14} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
