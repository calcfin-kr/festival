import Link from "next/link";

/** 아직 준비 중인 기능 안내 */
export default function ComingSoon({ emoji, title, desc, links }: { emoji: string; title: string; desc: string; links: { href: string; label: string }[] }) {
  return (
    <main className="mx-auto flex max-w-xl flex-1 flex-col items-center px-4 py-20 text-center">
      <p className="text-5xl">{emoji}</p>
      <h1 className="mt-4 text-2xl font-extrabold text-ink">{title}</h1>
      <p className="mt-2 rounded-full bg-soft px-3 py-1 text-xs font-bold text-muted">준비 중이에요</p>
      <p className="mt-4 text-sm leading-relaxed text-muted">{desc}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {links.map((l, i) => (
          <Link
            key={l.href}
            href={l.href}
            className={i === 0 ? "rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-dark" : "rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink hover:bg-soft"}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </main>
  );
}
