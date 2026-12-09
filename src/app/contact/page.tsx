import type { Metadata } from "next";
import { ContactFormClient } from "@/components/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact 合作聯繫",
  description: "活動紀錄、人像寫真與品牌影像拍攝合作洽詢與檔期詢問。",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-14 md:px-10 md:py-24">
      <ContactFormClient />
    </section>
  );
}
