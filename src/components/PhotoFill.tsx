import Image from "next/image";
import { PHOTOS, type PhotoKey } from "@/lib/photos";

/**
 * 부모 영역을 가득 채우는 사진 + 글씨가 잘 보이도록 어둡게 덮는 층.
 * 부모에 relative(또는 absolute)와 overflow-hidden을 주세요.
 */
export default function PhotoFill({
  photo,
  sizes = "100vw",
  priority = false,
  overlay = "bg-gradient-to-r from-black/70 via-black/40 to-black/10",
  zoomOnHover = false,
}: {
  photo: PhotoKey;
  sizes?: string;
  priority?: boolean;
  overlay?: string;
  zoomOnHover?: boolean;
}) {
  const p = PHOTOS[photo];
  return (
    <>
      <Image
        src={p.src}
        alt={p.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${zoomOnHover ? "transition duration-500 group-hover:scale-105" : ""}`}
      />
      {overlay && <span aria-hidden className={`absolute inset-0 ${overlay}`} />}
    </>
  );
}
