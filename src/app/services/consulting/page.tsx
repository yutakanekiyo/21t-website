import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import CTASection from "@/components/CTASection";
import { Users, Award, BookOpen, TrendingUp } from "lucide-react";

export const metadata: Metadata = {
  title: "コンサルティング事業",
  description:
    "ISO認証取得支援・経営改革・人材育成研修。技術士・主任審査員など200名の専門家ネットワークで製造業・サービス業・運送業・建築業を支援。",
};

const services = [
  {
    icon: Award,
    title: "ISO認証取得支援",
    description:
      "ISO 9001（品質）、ISO 14001（環境）などの認証取得を文書作成から取得まで一貫して支援します。審査対応・内部監査員育成も含めたフルサポートが可能です。",
  },
  {
    icon: TrendingUp,
    title: "経営改革・収益向上支援",
    description:
      "企業診断から改善実行・人材育成まで一貫して支援。現場の課題を分析し、具体的なアクションプランと成果指標を設定して収益改善を実現します。",
  },
  {
    icon: BookOpen,
    title: "人材育成・研修",
    description:
      "営業・品質・生産・購買・経理の各分野で実践的な研修プログラムを提供。大手企業での豊富な実務経験を持つ講師が担当します。",
  },
];

const industries = ["製造業", "サービス業", "運送業", "建築業"];

const team = [
  { role: "技術士 / 主任審査員 / 審査員補", count: "5名" },
  { role: "東証1部上場企業退職技術者", count: "15名" },
  { role: "会員数（キャリアコンサルタント共同組合・協会連携）", count: "200名" },
];

export default function ConsultingPage() {
  return (
    <>
      <div className="bg-[#F5F5F5] border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "事業内容", href: "/services/consulting" },
              { label: "コンサルティング事業" },
            ]}
          />
        </div>
      </div>

      <section className="bg-[#1E3A5F] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">コンサルティング事業</h1>
          <p className="text-gray-300 max-w-2xl">
            大手企業のOB技術者・審査員を中心とした専門家チームが、
            ISO認証取得から経営改革・人材育成まで、企業の課題解決を支援します。
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Services */}
          <h2 className="text-2xl font-bold text-[#1E3A5F] mb-8">サービス内容</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="border border-gray-200 rounded-lg p-6"
                >
                  <div className="bg-[#1E3A5F] text-white p-3 rounded inline-block mb-4">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-bold text-[#1E3A5F] text-lg mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Target Industries */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-[#1E3A5F] mb-6">対象業種</h2>
            <div className="flex flex-wrap gap-3">
              {industries.map((industry) => (
                <span
                  key={industry}
                  className="bg-[#F5F5F5] border border-gray-200 text-[#333333] px-4 py-2 rounded font-medium"
                >
                  {industry}
                </span>
              ))}
            </div>
          </div>

          {/* Team */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-[#1E3A5F] mb-6">支援体制</h2>
            <div className="bg-[#F5F5F5] rounded-lg p-6">
              <div className="flex items-start gap-3 mb-6">
                <Users size={24} className="text-[#1E3A5F] mt-0.5 flex-shrink-0" />
                <p className="text-sm text-gray-600 leading-relaxed">
                  キャリアコンサルタント共同組合・協会と連携し、全員が大手企業の定年または早期退職者で構成された実践経験豊富な専門家ネットワークです。
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <tbody>
                    {team.map((row, i) => (
                      <tr key={row.role} className={i % 2 === 0 ? "bg-white" : "bg-[#F5F5F5]"}>
                        <td className="p-3 text-gray-600 border border-gray-200">{row.role}</td>
                        <td className="p-3 font-bold text-[#1E3A5F] border border-gray-200 text-right">
                          {row.count}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
