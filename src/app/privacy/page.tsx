import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description: "有限会社21T企画のプライバシーポリシー。個人情報の取り扱いについてご説明します。",
};

export default function PrivacyPage() {
  return (
    <>
      <div className="bg-[#F5F5F5] border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "プライバシーポリシー" }]} />
        </div>
      </div>

      <section className="bg-[#1E3A5F] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold">プライバシーポリシー</h1>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-sm max-w-none text-[#333333] space-y-8">
            <p className="text-gray-600">
              有限会社21T企画（以下「当社」）は、お客様の個人情報を適切に保護・管理することを重要な責務と考えております。以下のプライバシーポリシーに従い、個人情報を取り扱います。
            </p>

            <div>
              <h2 className="text-xl font-bold text-[#1E3A5F] mb-4">
                1. 個人情報の定義
              </h2>
              <p className="text-gray-600 leading-relaxed">
                本ポリシーにおける「個人情報」とは、個人情報保護法に定める個人情報、すなわち生存する個人に関する情報であって、氏名・メールアドレス・電話番号等によって特定の個人を識別できる情報を指します。
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#1E3A5F] mb-4">
                2. 個人情報の収集
              </h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                当社は、以下の場合に個人情報を収集することがあります。
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-1">
                <li>お問い合わせフォームへの入力時</li>
                <li>メール・電話等によるお問い合わせ時</li>
                <li>お見積もり・ご注文の受付時</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#1E3A5F] mb-4">
                3. 個人情報の利用目的
              </h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                収集した個人情報は、以下の目的のみに使用します。
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-1">
                <li>お問い合わせへの回答・対応</li>
                <li>お見積もり・ご注文の処理</li>
                <li>製品・サービスに関するご連絡</li>
                <li>法令に基づく対応</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#1E3A5F] mb-4">
                4. 第三者への提供
              </h2>
              <p className="text-gray-600 leading-relaxed">
                当社は、以下の場合を除き、お客様の個人情報を第三者に提供・開示することはありません。
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-1 mt-3">
                <li>お客様の同意がある場合</li>
                <li>法令に基づき開示が必要な場合</li>
                <li>人の生命・身体・財産の保護のために必要な場合</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#1E3A5F] mb-4">
                5. 個人情報の管理
              </h2>
              <p className="text-gray-600 leading-relaxed">
                当社は、収集した個人情報を適切に管理し、不正アクセス・紛失・漏洩・改ざん等を防止するために必要な安全管理措置を講じます。
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#1E3A5F] mb-4">
                6. 個人情報の開示・訂正・削除
              </h2>
              <p className="text-gray-600 leading-relaxed">
                お客様は、当社が保有するご自身の個人情報について、開示・訂正・削除を請求することができます。請求される場合は、下記の窓口までご連絡ください。
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#1E3A5F] mb-4">
                7. Cookie・アクセス解析ツールについて
              </h2>
              <p className="text-gray-600 leading-relaxed">
                当社ウェブサイトでは、アクセス状況の分析・サービス改善のためにGoogle Analytics等のアクセス解析ツールを使用する場合があります。これらのツールはCookieを使用してデータを収集しますが、個人を特定する情報は含まれません。
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#1E3A5F] mb-4">
                8. プライバシーポリシーの変更
              </h2>
              <p className="text-gray-600 leading-relaxed">
                当社は、法令の改正や事業内容の変更等に伴い、本ポリシーを変更することがあります。変更後のポリシーは本ページに掲載します。
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#1E3A5F] mb-4">
                9. お問い合わせ窓口
              </h2>
              <div className="bg-[#F5F5F5] rounded-lg p-6 text-sm text-gray-600 space-y-1">
                <p className="font-bold text-[#1E3A5F]">有限会社21T企画</p>
                <p>〒259-1132 神奈川県伊勢原市桜台5-5-3</p>
                <p>
                  TEL:{" "}
                  <a href="tel:0463-90-4756" className="hover:text-[#E67E22]">
                    0463-90-4756
                  </a>
                </p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:info@21t.co.jp"
                    className="hover:text-[#E67E22]"
                  >
                    info@21t.co.jp
                  </a>
                </p>
                <p className="text-xs text-gray-500 mt-2">受付時間：平日 9:00〜18:00</p>
              </div>
            </div>

            <p className="text-xs text-gray-400">制定日：2026年4月</p>
          </div>
        </div>
      </section>
    </>
  );
}
