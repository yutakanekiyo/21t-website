import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "有限会社21T企画 | 工業用包装資材の提案型販売",
    template: "%s | 有限会社21T企画",
  },
  description:
    "製造業・物流業・建設業の現場を支える工業用包装資材（粘着テープ・フィルム・コンベアベルト・パレットラック・作業安全用品）の提案型販売。神奈川県伊勢原市。",
  keywords: [
    "工業用包装資材",
    "粘着テープ",
    "コンベアベルト",
    "パレットラック",
    "作業安全用品",
    "神奈川",
    "伊勢原",
    "21T企画",
  ],
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "有限会社21T企画",
    title: "有限会社21T企画 | 工業用包装資材の提案型販売",
    description:
      "製造業・物流業・建設業の現場を支える工業用包装資材の提案型販売。神奈川県伊勢原市。",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${notoSansJP.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
