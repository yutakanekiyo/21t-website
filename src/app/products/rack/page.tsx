import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import CTASection from "@/components/CTASection";
import Link from "next/link";

export const metadata: Metadata = {
  title: "パレットラック",
  description:
    "フォークリフト対応パレットラック。段あたり1〜4トン対応。スライドテーブル・ワゴンオプションあり。",
};

export default function RackPage() {
  return (
    <>
      <div className="bg-[#F5F5F5] border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "取扱製品", href: "/products" },
              { label: "パレットラック" },
            ]}
          />
        </div>
      </div>

      <section className="bg-[#1E3A5F] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">パレットラック</h1>
          <p className="text-gray-300 max-w-2xl">
            フォークリフト対応のパレットラック。段あたり1〜4トンの高耐荷重に対応し、
            倉庫の収納効率を大幅に向上させます。
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-xl font-bold text-[#1E3A5F] border-b-2 border-[#E67E22] pb-2 mb-6">
              フォークリフト対応パレットラック
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse mb-8">
                <thead>
                  <tr className="bg-[#F5F5F5]">
                    <th className="text-left p-3 font-bold text-[#1E3A5F] border border-gray-200">仕様項目</th>
                    <th className="text-left p-3 font-bold text-[#1E3A5F] border border-gray-200">内容</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { key: "対応荷重", value: "段あたり1トン〜4トン" },
                    { key: "フォークリフト対応", value: "標準フォーク幅対応" },
                    { key: "段数", value: "2段〜6段（カスタム対応可）" },
                    { key: "棚板", value: "スチール製棚板、メッシュ棚板" },
                    { key: "表面処理", value: "溶融亜鉛メッキ、粉体塗装" },
                    { key: "アンカー固定", value: "床面アンカー固定推奨" },
                  ].map((row, i) => (
                    <tr key={row.key} className={i % 2 === 0 ? "bg-white" : "bg-[#F5F5F5]"}>
                      <td className="p-3 font-medium border border-gray-200">{row.key}</td>
                      <td className="p-3 text-gray-600 border border-gray-200">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 className="text-xl font-bold text-[#1E3A5F] border-b-2 border-[#E67E22] pb-2 mb-6">
              オプション
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="font-bold text-[#1E3A5F] mb-2">スライドテーブル付き</h3>
                <p className="text-sm text-gray-600">
                  棚板をスライドして荷物を引き出せるオプション。
                  奥行きの深いラックでの作業効率を大幅に向上します。
                </p>
              </div>
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="font-bold text-[#1E3A5F] mb-2">ワゴン付き</h3>
                <p className="text-sm text-gray-600">
                  ラックに組み込み可能なワゴン（移動式棚）。
                  ピッキング作業や工程間搬送に活用できます。
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-[#F5F5F5] rounded-lg p-6">
            <h2 className="text-lg font-bold text-[#1E3A5F] mb-3">設置・選定のご相談</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              倉庫の広さ・保管物の重量・フォークリフトの種類に合わせた最適なラック構成をご提案します。
              現地調査・レイアウト提案も承りますので、お気軽にご相談ください。
            </p>
          </div>

          <div className="mt-12">
            <h2 className="text-lg font-bold text-[#1E3A5F] mb-4">関連カテゴリ</h2>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "缶・コンテナ・パレット", href: "/products/container" },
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
