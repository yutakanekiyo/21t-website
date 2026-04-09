import Link from "next/link";
import { Phone, Printer, Mail, MapPin } from "lucide-react";

const productLinks = [
  { label: "粘着テープ", href: "/products/tape" },
  { label: "フィルム・シート", href: "/products/film" },
  { label: "缶・コンテナ・パレット", href: "/products/container" },
  { label: "コンベアベルト", href: "/products/conveyor" },
  { label: "パレットラック", href: "/products/rack" },
  { label: "作業安全用品", href: "/products/safety" },
];

const serviceLinks = [
  { label: "コンサルティング事業", href: "/services/consulting" },
  { label: "設計・製作事業", href: "/services/design" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1E3A5F] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">有限会社21T企画</h3>
            <div className="space-y-2 text-sm text-gray-300">
              <div className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                <span>〒259-1132<br />神奈川県伊勢原市桜台5-5-3</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="flex-shrink-0" />
                <a href="tel:0463-90-4756" className="hover:text-[#E67E22] transition-colors">
                  0463-90-4756（代）
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Printer size={14} className="flex-shrink-0" />
                <span>FAX: 0463-90-4755</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="flex-shrink-0" />
                <a href="mailto:info@21t.co.jp" className="hover:text-[#E67E22] transition-colors">
                  info@21t.co.jp
                </a>
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-bold text-sm mb-4 text-gray-400 uppercase tracking-wide">取扱製品</h3>
            <ul className="space-y-2">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-300 hover:text-[#E67E22] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-sm mb-4 text-gray-400 uppercase tracking-wide">事業内容</h3>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-300 hover:text-[#E67E22] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Other Links */}
          <div>
            <h3 className="font-bold text-sm mb-4 text-gray-400 uppercase tracking-wide">その他</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/company" className="text-sm text-gray-300 hover:text-[#E67E22] transition-colors">
                  会社概要
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-gray-300 hover:text-[#E67E22] transition-colors">
                  お問い合わせ
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sm text-gray-300 hover:text-[#E67E22] transition-colors">
                  プライバシーポリシー
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#2a4f7a] text-center text-xs text-gray-400">
          <p>Copyright &copy; {new Date().getFullYear()} 有限会社21T企画 All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
