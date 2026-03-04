import Link from "next/link";
import Image from "next/image";
import { Package, ArrowRight } from "lucide-react";
import type { ProductList } from "@/types";
import clsx from "clsx";

interface Props {
  product: ProductList;
  className?: string;
}

export function ProductCard({ product, className }: Props) {
  return (
    <Link
      href={`/product/${product.articul}`}
      className={clsx("card group flex flex-col", className)}
    >
      <div className="aspect-square relative bg-steel/10 overflow-hidden">
        {product.main_image ? (
          <Image
            src={product.main_image.image}
            alt={product.main_image.alt || product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 25vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Package size={48} className="text-steel/30" strokeWidth={1.5} />
          </div>
        )}
        {product.in_stock ? (
          <span className="absolute top-2 right-2 px-2 py-0.5 text-xs bg-graphite/15 text-graphite border border-steel/30 rounded-sm">
            В наличии
          </span>
        ) : (
          <span className="absolute top-2 right-2 px-2 py-0.5 text-xs bg-steel/20 text-graphite border border-steel/30 rounded-sm">
            Под заказ
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="text-steel text-caption font-mono mb-1">{product.articul}</div>
        <h3 className="font-sans font-medium text-primary text-sm leading-snug mb-2 line-clamp-2 flex-1">
          {product.name}
        </h3>

        {(product.length_mm || product.width_mm || product.thickness_mm) && (
          <div className="flex flex-wrap gap-1 mb-3">
            {product.length_mm && (
              <span className="text-xs text-steel">L{product.length_mm}</span>
            )}
            {product.width_mm && (
              <span className="text-xs text-steel">× {product.width_mm}</span>
            )}
            {product.thickness_mm && (
              <span className="text-xs text-steel">t{product.thickness_mm}</span>
            )}
          </div>
        )}

        <div className="flex items-center justify-between mt-auto pt-3 border-t border-steel/10">
          <span className="font-sans font-semibold text-graphite text-sm">
            {product.price_display}
          </span>
          <ArrowRight
            size={16}
            className="text-graphite group-hover:translate-x-1 transition-transform"
            strokeWidth={1.5}
          />
        </div>
      </div>
    </Link>
  );
}
