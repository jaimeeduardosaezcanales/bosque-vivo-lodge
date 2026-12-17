"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Check, ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import { CABINS, type CabinOption } from "@/data/b2b";

function formatClp(amount: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function CabinGallerySection() {
  const [activeCabin, setActiveCabin] = useState<CabinOption | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    if (!activeCabin) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCabin(null);
      if (e.key === "ArrowRight") setPhotoIndex((i) => (i + 1) % activeCabin.gallery.length);
      if (e.key === "ArrowLeft")
        setPhotoIndex((i) => (i - 1 + activeCabin.gallery.length) % activeCabin.gallery.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeCabin]);

  function openGallery(cabin: CabinOption, startIdx = 0) {
    setActiveCabin(cabin);
    setPhotoIndex(startIdx);
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-3">
        {CABINS.map((cabin) => (
          <article
            key={cabin.id}
            className="flex flex-col justify-between overflow-hidden rounded-[12px] border border-ghost bg-bg transition-colors hover:border-ghost-strong"
          >
            <div>
              <button
                type="button"
                onClick={() => openGallery(cabin, 0)}
                className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden border-b border-ghost text-left"
              >
                <Image
                  src={cabin.image}
                  alt={cabin.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#171c19]/80 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-xs">
                  <Images className="h-3.5 w-3.5" />
                  Ver galería ({cabin.gallery.length} fotos)
                </span>
              </button>

              <div className="p-6 pb-0">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-outline">{cabin.step}</span>
                  <span className="rounded-[5px] border border-ghost-strong px-2 py-0.5 text-[11px] text-on-surface-variant">
                    {cabin.highlight}
                  </span>
                </div>
                <h3 className="type-h3 mt-4 text-on-surface">{cabin.name}</h3>
                <p className="mt-1 text-xs text-outline">{cabin.area}</p>
                <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">{cabin.description}</p>
                <ul className="mt-4 space-y-2 border-t border-ghost pt-4 text-xs text-on-surface-variant">
                  {cabin.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-on-surface" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mx-6 my-6 flex items-center justify-between border-t border-ghost pt-4">
              <div>
                <span className="block text-[11px] text-on-surface-variant">Tarifa directa</span>
                <span className="font-display text-lg font-semibold text-on-surface">
                  {formatClp(cabin.nightlyClp)} <span className="text-xs font-normal text-outline">/ noche</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => openGallery(cabin, 0)}
                className="cursor-pointer rounded-[8px] border border-ghost-strong px-3 py-1.5 text-xs font-medium text-on-surface transition-colors hover:bg-surface"
              >
                Fotos →
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeCabin && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Galería de ${activeCabin.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveCabin(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-[12px] border border-white/15 bg-[#151b18] text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="font-display text-base font-semibold">{activeCabin.name}</p>
                <p className="text-xs text-white/65">
                  {activeCabin.gallery[photoIndex].caption} · Foto {photoIndex + 1} de {activeCabin.gallery.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveCabin(null)}
                aria-label="Cerrar galería"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white/80 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={activeCabin.gallery[photoIndex].src}
                alt={activeCabin.gallery[photoIndex].caption}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover"
              />
              <button
                type="button"
                aria-label="Foto anterior"
                onClick={() =>
                  setPhotoIndex((i) => (i - 1 + activeCabin.gallery.length) % activeCabin.gallery.length)
                }
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-xs hover:bg-black/80"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Foto siguiente"
                onClick={() => setPhotoIndex((i) => (i + 1) % activeCabin.gallery.length)}
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-xs hover:bg-black/80"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 p-4">
              {activeCabin.gallery.map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setPhotoIndex(idx)}
                  className={`relative aspect-[16/10] cursor-pointer overflow-hidden rounded-[8px] border-2 transition-opacity ${
                    idx === photoIndex ? "border-white opacity-100" : "border-transparent opacity-55 hover:opacity-85"
                  }`}
                >
                  <Image src={photo.src} alt={photo.caption} fill sizes="280px" className="object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
