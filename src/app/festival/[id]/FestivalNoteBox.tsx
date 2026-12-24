import Link from "next/link";
import type { FestivalNote } from "@/data/festivalNotes";

/** 축제로 편집부 해설 (src/data/festivalNotes.ts) */
export default function FestivalNoteBox({ note }: { note: FestivalNote }) {
  return (
    <section className="rounded-2xl border border-line p-5 md:p-6">
      <h2 className="text-lg font-bold text-ink md:text-xl">축제로 노트</h2>
      <p className="mt-2 font-semibold leading-relaxed text-ink">{note.summary}</p>

      <div className="mt-5 space-y-5">
        {note.points.map((p) => (
          <div key={p.title}>
            <h3 className="font-bold text-ink">{p.title}</h3>
            <p className="mt-1 leading-relaxed text-ink/90">{p.body}</p>
          </div>
        ))}
        {note.visited && (
          <div>
            <h3 className="font-bold text-ink">직접 다녀왔어요 ({note.visited.date.replaceAll("-", ".")})</h3>
            <p className="mt-1 whitespace-pre-line leading-relaxed text-ink/90">{note.visited.body}</p>
          </div>
        )}
        <div>
          <h3 className="font-bold text-ink">출발 전에 주최 측에 확인하세요</h3>
          <ul className="mt-1 space-y-1 text-ink/90">
            {note.ask.map((a) => <li key={a} className="ml-5 list-disc">{a}</li>)}
          </ul>
        </div>
      </div>

      {note.guide && (
        <p className="mt-5">
          <Link href={note.guide.href} className="font-semibold text-brand hover:underline">{note.guide.label} →</Link>
        </p>
      )}
      <p className="mt-5 text-xs text-muted">
        글 · <Link href="/about" className="underline">축제로 편집부</Link> · 확인 <time dateTime={note.checked}>{note.checked.replaceAll("-", ".")}</time> · 한국관광공사에 등록된 정보를 바탕으로 정리했습니다.
      </p>
    </section>
  );
}
