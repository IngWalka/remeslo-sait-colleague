"use client";

import { useState } from "react";
import { ChevronRight, Layers } from "lucide-react";
import type { Category } from "@/types";
import clsx from "clsx";

interface Props {
  categories: Category[];
  selected: string;
  onSelect: (slug: string) => void;
}

function CategoryNode({
  cat,
  selected,
  onSelect,
  depth = 0,
}: {
  cat: Category;
  selected: string;
  onSelect: (slug: string) => void;
  depth?: number;
}) {
  const [open, setOpen] = useState(false);
  const hasChildren = cat.children && cat.children.length > 0;
  const isSelected = selected === cat.slug;

  return (
    <div>
      <div
        className={clsx(
          "flex items-center gap-2 px-3 py-2 rounded-sm cursor-pointer text-sm transition-colors group",
          isSelected
            ? "bg-graphite/15 text-primary border border-steel/30"
            : "text-graphite hover:text-primary hover:bg-primary/5",
          depth > 0 && "ml-4"
        )}
        style={{ paddingLeft: `${12 + depth * 12}px` }}
      >
        {hasChildren && (
          <button
            onClick={(e) => { e.stopPropagation(); setOpen(!open); }}
            className="shrink-0"
          >
            <ChevronRight
              size={14}
              className={clsx("transition-transform", open && "rotate-90")}
              strokeWidth={1.5}
            />
          </button>
        )}
        {!hasChildren && <div className="w-3.5 h-3.5 shrink-0" />}
        <button
          className="flex-1 text-left truncate"
          onClick={() => onSelect(cat.slug)}
        >
          {cat.name}
        </button>
        {cat.products_count > 0 && (
          <span className="text-steel text-xs shrink-0">{cat.products_count}</span>
        )}
      </div>

      {open && hasChildren && (
        <div>
          {cat.children!.map((child) => (
            <CategoryNode
              key={child.id}
              cat={child}
              selected={selected}
              onSelect={onSelect}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function CategoryTree({ categories, selected, onSelect }: Props) {
  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-3 pb-3 border-b border-steel/20">
        <Layers size={16} className="text-graphite" strokeWidth={1.5} />
        <span className="text-primary font-semibold text-sm">Категории</span>
      </div>
      <div className="space-y-0.5">
        {categories.map((cat) => (
          <CategoryNode
            key={cat.id}
            cat={cat}
            selected={selected}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
}
