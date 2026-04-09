"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const navItems = [
  { label: "取扱製品", href: "/products" },
  { label: "事業内容", href: "/services/consulting" },
  { label: "会社概要", href: "/company" },
  { label: "お問い合わせ", href: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-[#1E3A5F] text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <span className="text-xl font-bold tracking-wide">
              有限会社21T企画
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium hover:text-[#E67E22] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Tel + CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:0463-90-4756"
              className="flex items-center gap-1 text-sm hover:text-[#E67E22] transition-colors"
            >
              <Phone size={14} />
              <span>0463-90-4756</span>
            </a>
            <Link
              href="/contact"
              className="bg-[#E67E22] hover:bg-[#ca6f1e] text-white text-sm font-bold px-4 py-2 rounded transition-colors"
            >
              お問い合わせ
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="メニューを開く"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#162d4a] border-t border-[#2a4f7a]">
          <nav className="px-4 py-3 flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium py-2 hover:text-[#E67E22] transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="tel:0463-90-4756"
              className="flex items-center gap-2 text-sm py-2"
            >
              <Phone size={14} />
              0463-90-4756
            </a>
            <Link
              href="/contact"
              className="bg-[#E67E22] text-white text-sm font-bold px-4 py-2 rounded text-center"
              onClick={() => setMenuOpen(false)}
            >
              お問い合わせ
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
