"use client";

import { useState } from "react";
import Link from "next/link";

type FormData = {
  inquiryType: string;
  companyName: string;
  department: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  privacyAgreed: boolean;
  honeypot: string;
};

const inquiryTypes = [
  "製品について",
  "コンサルティングについて",
  "設計・製作について",
  "その他",
];

const initialData: FormData = {
  inquiryType: "",
  companyName: "",
  department: "",
  name: "",
  email: "",
  phone: "",
  message: "",
  privacyAgreed: false,
  honeypot: "",
};

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (!formData.inquiryType) newErrors.inquiryType = "お問い合わせ種別を選択してください";
    if (!formData.companyName.trim()) newErrors.companyName = "会社名を入力してください";
    if (!formData.name.trim()) newErrors.name = "お名前を入力してください";
    if (!formData.email.trim()) {
      newErrors.email = "メールアドレスを入力してください";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "正しいメールアドレスを入力してください";
    }
    if (!formData.message.trim()) newErrors.message = "お問い合わせ内容を入力してください";
    if (!formData.privacyAgreed) newErrors.privacyAgreed = "個人情報の取り扱いに同意してください";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Honeypot check
    if (formData.honeypot) return;

    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData(initialData);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = type === "checkbox" ? (e.target as HTMLInputElement).checked : undefined;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  if (status === "success") {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
        <div className="text-green-600 text-4xl mb-4">✓</div>
        <h3 className="text-xl font-bold text-green-700 mb-2">
          お問い合わせを受け付けました
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          内容を確認のうえ、担当者よりご連絡いたします。
          <br />
          自動返信メールをお送りしましたのでご確認ください。
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Honeypot */}
      <div aria-hidden="true" className="hidden">
        <input
          type="text"
          name="honeypot"
          value={formData.honeypot}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* Inquiry Type */}
      <div>
        <fieldset>
          <legend className="block text-sm font-bold text-[#333333] mb-2">
            お問い合わせ種別
            <span className="text-red-500 ml-1">*</span>
          </legend>
          <div className="flex flex-wrap gap-4">
            {inquiryTypes.map((type) => (
              <label key={type} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="inquiryType"
                  value={type}
                  checked={formData.inquiryType === type}
                  onChange={handleChange}
                  className="accent-[#1E3A5F]"
                />
                <span className="text-sm">{type}</span>
              </label>
            ))}
          </div>
          {errors.inquiryType && (
            <p className="text-red-500 text-xs mt-1">{errors.inquiryType}</p>
          )}
        </fieldset>
      </div>

      {/* Company Name */}
      <div>
        <label htmlFor="companyName" className="block text-sm font-bold text-[#333333] mb-1">
          会社名 <span className="text-red-500">*</span>
        </label>
        <input
          id="companyName"
          type="text"
          name="companyName"
          value={formData.companyName}
          onChange={handleChange}
          className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] ${
            errors.companyName ? "border-red-400" : "border-gray-300"
          }`}
          placeholder="例：株式会社〇〇"
        />
        {errors.companyName && (
          <p className="text-red-500 text-xs mt-1">{errors.companyName}</p>
        )}
      </div>

      {/* Department */}
      <div>
        <label htmlFor="department" className="block text-sm font-bold text-[#333333] mb-1">
          部署名 <span className="text-gray-400 text-xs">（任意）</span>
        </label>
        <input
          id="department"
          type="text"
          name="department"
          value={formData.department}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
          placeholder="例：購買部"
        />
      </div>

      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-bold text-[#333333] mb-1">
          お名前 <span className="text-red-500">*</span>
        </label>
        <input
          id="name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] ${
            errors.name ? "border-red-400" : "border-gray-300"
          }`}
          placeholder="例：山田 太郎"
        />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-bold text-[#333333] mb-1">
          メールアドレス <span className="text-red-500">*</span>
        </label>
        <input
          id="email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] ${
            errors.email ? "border-red-400" : "border-gray-300"
          }`}
          placeholder="例：yamada@example.co.jp"
          autoComplete="email"
        />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className="block text-sm font-bold text-[#333333] mb-1">
          電話番号 <span className="text-gray-400 text-xs">（任意）</span>
        </label>
        <input
          id="phone"
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
          placeholder="例：03-0000-0000"
          autoComplete="tel"
        />
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-bold text-[#333333] mb-1">
          お問い合わせ内容 <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={6}
          className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] resize-y ${
            errors.message ? "border-red-400" : "border-gray-300"
          }`}
          placeholder="製品名・数量・ご用途などをご記入ください"
        />
        {errors.message && (
          <p className="text-red-500 text-xs mt-1">{errors.message}</p>
        )}
      </div>

      {/* Privacy Agreement */}
      <div>
        <label className="flex items-start gap-2 cursor-pointer">
          <input
            type="checkbox"
            name="privacyAgreed"
            checked={formData.privacyAgreed}
            onChange={handleChange}
            className="mt-0.5 accent-[#1E3A5F]"
          />
          <span className="text-sm text-gray-600">
            <Link href="/privacy" className="text-[#1E3A5F] underline hover:text-[#E67E22]">
              個人情報の取り扱い
            </Link>
            に同意します
            <span className="text-red-500 ml-1">*</span>
          </span>
        </label>
        {errors.privacyAgreed && (
          <p className="text-red-500 text-xs mt-1">{errors.privacyAgreed}</p>
        )}
      </div>

      {status === "error" && (
        <div className="bg-red-50 border border-red-200 rounded p-3 text-sm text-red-600">
          送信に失敗しました。お手数ですが、再度お試しいただくか、お電話でお問い合わせください。
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full bg-[#E67E22] hover:bg-[#ca6f1e] disabled:bg-gray-400 text-white font-bold py-3 rounded transition-colors"
      >
        {status === "sending" ? "送信中..." : "送信する"}
      </button>
    </form>
  );
}
