import Link from "next/link";
import PhotoFill from "@/components/PhotoFill";
import { MBTI_TRIPS } from "@/lib/themes";

/** MBTI 16유형 선택 격자 */
export default function MbtiGrid({ active }: { active?: string }) {
  return (
    <ul className="grid grid-cols-4 gap-2 sm:gap-3 md:grid-cols-8">
      {MBTI_TRIPS.map((m) => (
        <li key={m.type}>
          <Link
            href={`/theme/mbti/${m.type.toLowerCase()}`}
            aria-current={active === m.type ? "page" : undefined}
            className="group relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-2xl bg-ink text-white ring-brand ring-offset-2 ring-offset-surface transition hover:-translate-y-0.5 aria-[current=page]:ring-[3px]"
          >
            <PhotoFill photo={m.photo} sizes="(min-width: 768px) 140px, 25vw" overlay="bg-black/45" zoomOnHover />
            <span className="relative text-base font-black tracking-wider sm:text-xl">{m.type}</span>
            <span className="relative mt-1 hidden text-center text-[11px] font-semibold text-white/90 sm:block">#{m.tags[0]}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
