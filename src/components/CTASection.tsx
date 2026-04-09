import Link from "next/link";
import { Phone, Mail } from "lucide-react";

export default function CTASection() {
  return (
    <section className="bg-[#1E3A5F] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          製品・サービスについてお気軽にご相談ください
        </h2>
        <p className="text-gray-300 mb-8 max-w-xl mx-auto">
          お見積もり・取扱の可否・仕様のご確認など、まずはお気軽にお問い合わせください。
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="bg-[#E67E22] hover:bg-[#ca6f1e] text-white font-bold px-8 py-3 rounded transition-colors flex items-center gap-2"
          >
            <Mail size={18} />
            お問い合わせフォーム
          </Link>
          <a
            href="tel:0463-90-4756"
            className="border border-white hover:bg-white hover:text-[#1E3A5F] text-white font-bold px-8 py-3 rounded transition-colors flex items-center gap-2"
          >
            <Phone size={18} />
            0463-90-4756
          </a>
        </div>
        <p className="mt-4 text-xs text-gray-400">
          受付時間：平日 9:00〜18:00
        </p>
      </div>
    </section>
  );
}
