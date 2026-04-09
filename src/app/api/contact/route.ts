import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();

  // Honeypot check
  if (body.honeypot) {
    return NextResponse.json({ ok: true });
  }

  const { inquiryType, companyName, department, name, email, phone, message } = body;

  // Basic validation
  if (!inquiryType || !companyName || !name || !email || !message) {
    return NextResponse.json({ error: "必須項目が未入力です" }, { status: 400 });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return NextResponse.json({ error: "メールアドレスが不正です" }, { status: 400 });
  }

  // Resend integration (requires RESEND_API_KEY env var)
  const RESEND_API_KEY = process.env.RESEND_API_KEY;

  if (!RESEND_API_KEY) {
    // Development: log and return success without sending
    console.log("=== Contact Form Submission ===");
    console.log({ inquiryType, companyName, department, name, email, phone, message });
    return NextResponse.json({ ok: true });
  }

  const adminEmailBody = `
お問い合わせが届きました。

【種別】${inquiryType}
【会社名】${companyName}
【部署名】${department || "（未入力）"}
【お名前】${name}
【メール】${email}
【電話番号】${phone || "（未入力）"}

【お問い合わせ内容】
${message}
`.trim();

  const autoReplyBody = `
${name} 様

お問い合わせありがとうございます。
有限会社21T企画です。

内容を確認のうえ、担当者よりご連絡いたします。
（営業時間：平日 9:00〜18:00）

──────────────────────
【お問い合わせ内容（控え）】

種別：${inquiryType}
会社名：${companyName}
お名前：${name}
内容：
${message}
──────────────────────

有限会社21T企画
〒259-1132 神奈川県伊勢原市桜台5-5-3
TEL: 0463-90-4756
Email: info@21t.co.jp
`.trim();

  const sendEmail = async (to: string, subject: string, text: string) => {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "noreply@21t.co.jp",
        to,
        subject,
        text,
      }),
    });
    return res;
  };

  try {
    // Send to admin
    await sendEmail(
      "info@21t.co.jp",
      `【お問い合わせ】${inquiryType} - ${companyName} ${name}様`,
      adminEmailBody
    );

    // Auto reply to sender
    await sendEmail(
      email,
      "【有限会社21T企画】お問い合わせを受け付けました",
      autoReplyBody
    );

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Email send error:", err);
    return NextResponse.json({ error: "送信に失敗しました" }, { status: 500 });
  }
}
