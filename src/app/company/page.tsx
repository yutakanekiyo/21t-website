import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "会社概要",
  description:
    "有限会社21T企画の会社概要。1996年設立、神奈川県伊勢原市。工業用包装資材の加工販売・コンサルティング・産業用製品の設計製作を行っています。",
};

const companyInfo = [
  { key: "名称", value: "有限会社 21T企画" },
  { key: "英文名", value: "21T PLANNING INC." },
  { key: "代表取締役", value: "米山 哲也" },
  { key: "設立", value: "1996年9月" },
  { key: "資本金", value: "300万円" },
  { key: "年間売上高", value: "1億円" },
  { key: "従業員数", value: "7名" },
  { key: "所在地", value: "〒259-1132 神奈川県伊勢原市桜台5-5-3" },
  { key: "TEL", value: "0463-90-4756（代）" },
  { key: "FAX", value: "0463-90-4755" },
  { key: "Email", value: "info@21t.co.jp" },
  { key: "取引金融機関", value: "横浜銀行伊勢原支店、平塚信用金庫" },
  {
    key: "事業内容",
    value:
      "コンサルティング事業 / 工業用包装資材の加工販売 / 産業用ゴム製品・金型の設計製作 / 超硬合金刃物の設計製作販売",
  },
];

export default function CompanyPage() {
  return (
    <>
      <div className="bg-[#F5F5F5] border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "会社概要" }]} />
        </div>
      </div>

      <section className="bg-[#1E3A5F] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">会社概要</h1>
          <p className="text-gray-300 max-w-2xl">
            有限会社21T企画は1996年の設立以来、工業用包装資材の提案型販売を中心に、
            製造業・物流業・建設業の現場を支えてきました。
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#1E3A5F] mb-8">基本情報</h2>
          <div className="overflow-x-auto mb-16">
            <table className="w-full text-sm border-collapse">
              <tbody>
                {companyInfo.map((row, i) => (
                  <tr key={row.key}>
                    <th className="text-left p-4 font-bold text-[#1E3A5F] bg-[#F5F5F5] border border-gray-200 w-1/4 whitespace-nowrap">
                      {row.key}
                    </th>
                    <td className="p-4 text-[#333333] border border-gray-200">
                      {row.key === "TEL" ? (
                        <a
                          href={`tel:${row.value.replace(/[^0-9]/g, "")}`}
                          className="hover:text-[#E67E22] transition-colors"
                        >
                          {row.value}
                        </a>
                      ) : row.key === "Email" ? (
                        <a
                          href={`mailto:${row.value}`}
                          className="hover:text-[#E67E22] transition-colors"
                        >
                          {row.value}
                        </a>
                      ) : (
                        row.value
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Map */}
          <div>
            <h2 className="text-2xl font-bold text-[#1E3A5F] mb-6">アクセス</h2>
            <p className="text-sm text-gray-600 mb-4">
              〒259-1132 神奈川県伊勢原市桜台5-5-3
            </p>
            <div className="rounded-lg overflow-hidden border border-gray-200 aspect-video max-h-96">
              <iframe
                src="https://maps.google.com/maps?q=%E7%A5%9E%E5%A5%88%E5%B7%9D%E7%9C%8C%E4%BC%8A%E5%8B%A2%E5%8E%9F%E5%B8%82%E6%A1%9C%E5%8F%B05-5-3&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="有限会社21T企画 地図"
              />
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
