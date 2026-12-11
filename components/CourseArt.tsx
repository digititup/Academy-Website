import Image from "next/image";
import { accents, portraits, typeLabel } from "@/lib/products";

type Props = {
  title: string;
  titleNp?: string | null;
  type: string;
  accent: string;
  thumbnail?: string | null;
  index?: number;
  size?: "sm" | "lg";
};

/** Auto-generated course artwork (used when no thumbnail is uploaded). */
export function CourseArt({ title, titleNp, type, accent, thumbnail, index = 0, size = "sm" }: Props) {
  if (thumbnail) {
    return (
      <div className="relative aspect-video overflow-hidden bg-ink">
        <Image src={thumbnail} alt={title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" />
      </div>
    );
  }
  const a = accents[accent] ?? accents.green;
  const portrait = portraits[index % portraits.length];
  return (
    <div className={`relative aspect-video overflow-hidden bg-gradient-to-br ${a.bg} ${a.fg}`}>
      <div className="grain absolute inset-0 opacity-60" />
      <div className="absolute -right-6 bottom-0 h-[92%] w-[52%]">
        <div className="absolute inset-0 overflow-hidden rounded-tl-[2.5rem] [mask-image:linear-gradient(to_left,black_60%,transparent)]">
          <Image src={portrait} alt="" fill sizes="300px" className="object-cover object-top mix-blend-luminosity opacity-90" />
        </div>
      </div>
      <div className={`relative flex h-full max-w-[62%] flex-col justify-between ${size === "lg" ? "p-7" : "p-5"}`}>
        <span className={`w-fit rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${a.chip}`}>{typeLabel[type]}</span>
        <div>
          {titleNp && <p className={`np font-semibold opacity-85 ${size === "lg" ? "text-lg" : "text-sm"}`}>{titleNp}</p>}
          <p className={`font-display font-extrabold leading-[1.02] ${size === "lg" ? "text-4xl" : "text-[1.4rem]"}`}>{title}</p>
        </div>
      </div>
    </div>
  );
}
