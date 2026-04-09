import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import ContactForm from "./ContactForm";
import { Phone, Mail, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description:
    "有限会社21T企画へのお問い合わせ。製品・コンサルティング・設計製作についてお気軽にご相談ください。",
};

export default function ContactPage() {
  return (
    <>
      <div className="bg-[#F5F5F5] border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "お問い合わせ" }]} />
        </div>
      </div>

      <section className="bg-[#1E3A5F] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">お問い合わせ</h1>
          <p className="text-gray-300 max-w-2xl">
            製品・サービスについてのご質問、お見積もりのご依頼など、
            お気軽にお問い合わせください。
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <h2 className="text-xl font-bold text-[#1E3A5F] mb-6">
                お問い合わせ方法
              </h2>
              <div className="space-y-6">
                <div className="flex gap-3">
                  <div className="bg-[#1E3A5F] text-white p-2 rounded h-fit">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-[#1E3A5F] mb-1">お電話</p>
                    <a
                      href="tel:0463-90-4756"
                      className="text-lg font-bold hover:text-[#E67E22] transition-colors"
                    >
                      0463-90-4756
                    </a>
                    <p className="text-xs text-gray-500 mt-1">（代表）</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="bg-[#1E3A5F] text-white p-2 rounded h-fit">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-[#1E3A5F] mb-1">メール</p>
                    <a
                      href="mailto:info@21t.co.jp"
                      className="hover:text-[#E67E22] transition-colors break-all"
                    >
                      info@21t.co.jp
                    </a>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="bg-[#1E3A5F] text-white p-2 rounded h-fit">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-[#1E3A5F] mb-1">受付時間</p>
                    <p className="text-sm text-gray-600">
                      平日 9:00〜18:00
                    </p>
                    <p className="text-xs text-gray-500">
                      土日祝日・年末年始を除く
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 bg-[#F5F5F5] rounded-lg text-sm text-gray-600 leading-relaxed">
                <p className="font-bold text-[#1E3A5F] mb-2">FAX</p>
                <p>0463-90-4755</p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <h2 className="text-xl font-bold text-[#1E3A5F] mb-6">
                お問い合わせフォーム
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
