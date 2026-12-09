"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, ExternalLink, Send } from "lucide-react";
import { siteConfig } from "@/config/site";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; mode: "sent" | "demo"; mailtoHref: string }
  | { status: "error"; message: string };

export function ContactFormClient() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [shootType, setShootType] = useState<string>(
    siteConfig.contact.shootTypes[0]
  );
  const [shootDate, setShootDate] = useState("");
  const [message, setMessage] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[攝影合作洽詢] ${shootType} — ${name}`);
    const body = encodeURIComponent(
      `姓名：${name}\n回覆信箱：${email}\n拍攝類型：${shootType}\n預計日期：${
        shootDate || "尚未確定"
      }\n\n需求說明：\n${message}`
    );
    return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setSubmitState({ status: "error", message: "請填寫您的稱呼或單位名稱。" });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setSubmitState({ status: "error", message: "請填寫有效的 Email 信箱。" });
      return;
    }
    if (trimmedMessage.length < 5) {
      setSubmitState({
        status: "error",
        message: "請簡述拍攝需求（至少 5 個字），方便快速回覆報價與檔期。",
      });
      return;
    }

    const mailtoHref = buildMailtoHref();
    const accessKey = siteConfig.contact.web3formsAccessKey;

    if (!accessKey) {
      setSubmitState({
        status: "success",
        mode: "demo",
        mailtoHref,
      });
      return;
    }

    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[攝影合作洽詢] ${shootType} — ${trimmedName}`,
          from_name: "HAMILTON Portfolio Inquiry",
          name: trimmedName,
          email: trimmedEmail,
          replyto: trimmedEmail,
          拍攝類型: shootType,
          預計日期: shootDate.trim() || "尚未確定",
          需求說明: trimmedMessage,
          botcheck: "",
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !data.success) {
        setSubmitState({
          status: "error",
          message:
            data.message ||
            "送出失敗，請稍後再試或直接來信至 agp1p7@gmail.com。",
        });
        return;
      }

      setSubmitState({
        status: "success",
        mode: "sent",
        mailtoHref,
      });
      setName("");
      setEmail("");
      setShootDate("");
      setMessage("");
    } catch {
      setSubmitState({
        status: "error",
        message: "網路連線異常，請稍後再試或直接來信聯繫。",
      });
    }
  };

  return (
    <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 items-start">
      {/* Left Column: Direct Channels */}
      <div className="lg:col-span-5 space-y-10">
        <div className="space-y-4">
          <p className="text-[11px] uppercase tracking-[0.26em] text-ink-muted">
            {siteConfig.contact.eyebrow}
          </p>
          <h1 className="font-serif text-3xl md:text-4xl font-normal tracking-[0.03em] text-ink">
            {siteConfig.contact.headline}
          </h1>
          <p className="text-sm leading-relaxed text-ink-muted">
            {siteConfig.contact.intro}
          </p>
        </div>

        <div className="space-y-6 border-t border-hairline pt-8">
          {/* Email Copy Block */}
          <div className="space-y-2">
            <span className="block text-[11px] uppercase tracking-[0.2em] text-ink-muted">
              Direct Email
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-serif text-lg md:text-xl tracking-[0.03em] text-ink hover:text-accent transition-colors"
              >
                {siteConfig.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 border border-hairline px-3 py-1 text-[11px] tracking-[0.1em] text-ink-muted transition-colors hover:border-ink hover:text-ink"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3" strokeWidth={1.8} />
                    <span>已複製</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" strokeWidth={1.5} />
                    <span>複製信箱</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Social & Messaging Links */}
          <div className="space-y-3">
            <span className="block text-[11px] uppercase tracking-[0.2em] text-ink-muted">
              Social & Messaging
            </span>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-ink hover:text-accent transition-colors"
                >
                  <span>Instagram ({siteConfig.instagramHandle})</span>
                  <ExternalLink className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.5} />
                </a>
              </li>
              {siteConfig.lineUrl && (
                <li>
                  <a
                    href={siteConfig.lineUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-ink hover:text-accent transition-colors"
                  >
                    <span>LINE ({siteConfig.lineId})</span>
                    <ExternalLink className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.5} />
                  </a>
                </li>
              )}
              {siteConfig.threadsUrl && (
                <li>
                  <a
                    href={siteConfig.threadsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-ink hover:text-accent transition-colors"
                  >
                    <span>Threads</span>
                    <ExternalLink className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.5} />
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="border-t border-hairline pt-6 text-xs leading-relaxed text-ink-muted">
            <p>{siteConfig.location}</p>
            <p className="mt-1">{siteConfig.availabilityNote}</p>
          </div>
        </div>
      </div>

      {/* Right Column: Concise Inquiry Form */}
      <div className="lg:col-span-6 lg:col-start-7">
        <form
          onSubmit={handleSubmit}
          className="border border-hairline bg-white/60 p-6 sm:p-8 md:p-10 space-y-6"
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <label
                htmlFor="contact-name"
                className="block text-xs tracking-[0.12em] text-ink"
              >
                您的稱呼 <span className="text-accent">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="王先生 / 小陳"
                className="w-full border-b border-hairline bg-transparent py-2.5 text-sm text-ink placeholder:text-ink-muted/50 focus:border-ink focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-email"
                className="block text-xs tracking-[0.12em] text-ink"
              >
                回覆信箱 <span className="text-accent">*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full border-b border-hairline bg-transparent py-2.5 text-sm text-ink placeholder:text-ink-muted/50 focus:border-ink focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label
                htmlFor="contact-type"
                className="block text-xs tracking-[0.12em] text-ink"
              >
                拍攝類型 <span className="text-accent">*</span>
              </label>
              <select
                id="contact-type"
                value={shootType}
                onChange={(e) => setShootType(e.target.value)}
                className="w-full border-b border-hairline bg-transparent py-2.5 pr-6 text-sm text-ink focus:border-ink focus:outline-none transition-colors"
              >
                {siteConfig.contact.shootTypes.map((type) => (
                  <option key={type} value={type} className="bg-paper text-ink">
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-date"
                className="block text-xs tracking-[0.12em] text-ink"
              >
                預計拍攝日期或月份
              </label>
              <input
                id="contact-date"
                type="text"
                value={shootDate}
                onChange={(e) => setShootDate(e.target.value)}
                placeholder="例：2026/12 月中、或尚未決定"
                className="w-full border-b border-hairline bg-transparent py-2.5 text-sm text-ink placeholder:text-ink-muted/50 focus:border-ink focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="contact-message"
              className="block text-xs tracking-[0.12em] text-ink"
            >
              拍攝地點、時間長度或需求簡述 <span className="text-accent">*</span>
            </label>
            <textarea
              id="contact-message"
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="請簡單說明活動內容、拍攝地點、希望呈現的風格或預算區間..."
              className="w-full border border-hairline bg-paper/40 p-3.5 text-sm leading-relaxed text-ink placeholder:text-ink-muted/50 focus:border-ink focus:outline-none transition-colors"
            />
          </div>

          {submitState.status === "error" && (
            <div
              role="alert"
              className="border border-red-300 bg-red-50/70 px-4 py-3 text-xs text-red-900"
            >
              {submitState.message}
            </div>
          )}

          {submitState.status === "success" && (
            <div
              role="status"
              className="border border-hairline bg-paper-muted px-4 py-4 text-xs leading-relaxed text-ink space-y-2"
            >
              {submitState.mode === "sent" ? (
                <p>
                  感謝您的來信！詢價訊息已成功寄出，通常會在 24 小時內回覆您。
                </p>
              ) : (
                <>
                  <p className="font-medium">
                    已為您整理好詢價信件內容！
                  </p>
                  <p className="text-ink-muted">
                    請點擊下方按鈕開啟郵件軟體寄送至{" "}
                    <span className="text-ink">{siteConfig.email}</span>
                    ，或直接私訊 Instagram（{siteConfig.instagramHandle}）。
                  </p>
                  <a
                    href={submitState.mailtoHref}
                    className="inline-block underline underline-offset-4 text-ink hover:text-accent"
                  >
                    開啟郵件軟體寄出這封詢價信 →
                  </a>
                </>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={submitState.status === "submitting"}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 bg-ink px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-paper transition-colors hover:bg-accent disabled:opacity-50"
          >
            <Send className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>
              {submitState.status === "submitting"
                ? "傳送中..."
                : "Send Inquiry · 送出詢價"}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
