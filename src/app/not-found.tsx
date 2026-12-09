import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-28 md:px-10 text-center space-y-6">
      <p className="text-[11px] uppercase tracking-[0.26em] text-ink-muted">
        404 — Not Found
      </p>
      <h1 className="font-serif text-3xl md:text-5xl font-normal text-ink">
        找不到這個頁面
      </h1>
      <p className="text-sm text-ink-muted">
        您要瀏覽的攝影系列或頁面可能已經移動或不存在。
      </p>
      <div className="pt-2">
        <Link
          href="/"
          className="inline-block border border-ink px-6 py-3 text-xs uppercase tracking-[0.2em] text-ink transition-colors hover:bg-ink hover:text-paper"
        >
          回到首頁 Home
        </Link>
      </div>
    </section>
  );
}
