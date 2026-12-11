"use client";
import { useState } from "react";
import { ytThumb } from "@/lib/video";

export function LiteYouTube({ id, title, className = "" }: { id: string; title: string; className?: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className={`relative aspect-video overflow-hidden bg-ink ${className}`}>
      {on ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button onClick={() => setOn(true)} className="group absolute inset-0 size-full cursor-pointer" aria-label={`Play: ${title}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ytThumb(id)} alt="" loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent" />
          <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-brand shadow-2xl transition group-hover:scale-110">
            <svg viewBox="0 0 24 24" className="ml-1 size-7" fill="currentColor"><path d="M7 4.5v15l13-7.5z" /></svg>
          </span>
        </button>
      )}
    </div>
  );
}
