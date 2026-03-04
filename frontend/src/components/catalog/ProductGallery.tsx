"use client";

import { useState } from "react";
import Image from "next/image";
import { Package, ChevronLeft, ChevronRight } from "lucide-react";
import type { ProductImage } from "@/types";
import clsx from "clsx";

interface Props {
  images: ProductImage[];
  productName: string;
}

export function ProductGallery({ images, productName }: Props) {
  const [current, setCurrent] = useState(0);

  if (images.length === 0) {
    return (
      <div className="aspect-square rounded-sm bg-steel/10 border border-steel/20 flex items-center justify-center">
        <Package size={80} className="text-steel/20" strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="relative aspect-square rounded-sm overflow-hidden bg-steel/10 border border-steel/20 group">
        <Image
          src={images[current].image}
          alt={images[current].alt || productName}
          fill
          className="object-contain"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
        {images.length > 1 && (
          <>
            <button
              onClick={() => setCurrent((c) => Math.max(0, c - 1))}
              disabled={current === 0}
              className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-9 sm:h-9 min-w-[44px] min-h-[44px] bg-primary/90 border border-steel/20 rounded-sm flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity disabled:opacity-30 text-white touch-manipulation"
            >
              <ChevronLeft size={18} strokeWidth={1.5} />
            </button>
            <button
              onClick={() => setCurrent((c) => Math.min(images.length - 1, c + 1))}
              disabled={current === images.length - 1}
              className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-9 sm:h-9 min-w-[44px] min-h-[44px] bg-primary/90 border border-steel/20 rounded-sm flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity disabled:opacity-30 text-white touch-manipulation"
            >
              <ChevronRight size={18} strokeWidth={1.5} />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex gap-2 flex-wrap">
          {images.map((img, idx) => (
<button
            key={img.id}
              onClick={() => setCurrent(idx)}
              className={clsx(
                "w-14 h-14 sm:w-16 sm:h-16 min-w-[44px] min-h-[44px] rounded-sm overflow-hidden border transition-colors shrink-0 relative touch-manipulation",
                idx === current
                  ? "border-graphite"
                  : "border-steel/20 hover:border-graphite/50"
              )}
            >
              <Image
                src={img.image}
                alt={img.alt || `${productName} ${idx + 1}`}
                fill
                className="object-cover"
                sizes="64px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
