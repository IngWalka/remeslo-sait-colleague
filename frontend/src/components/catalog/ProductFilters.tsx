"use client";

import { useState } from "react";
import { SlidersHorizontal, ChevronDown } from "lucide-react";
import clsx from "clsx";

interface Props {
  onChange: (filters: Record<string, string>) => void;
}

export function ProductFilters({ onChange }: Props) {
  const [open, setOpen] = useState(true);
  const [filters, setFilters] = useState({
    in_stock: "",
    price_type: "",
    length_min: "",
    length_max: "",
    thickness_min: "",
    thickness_max: "",
    steel_grade: "",
  });

  function update(key: string, value: string) {
    const next = { ...filters, [key]: value };
    setFilters(next);
    const clean = Object.fromEntries(
      Object.entries(next).filter(([, v]) => v !== "")
    );
    onChange(clean);
  }

  return (
    <div className="card">
      <button
        className="flex items-center justify-between w-full p-4 text-left"
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-center gap-2 text-primary font-semibold text-sm">
          <SlidersHorizontal size={16} className="text-graphite" strokeWidth={1.5} />
          Фильтры
        </div>
        <ChevronDown
          size={16}
          className={clsx("text-graphite transition-transform", !open && "-rotate-90")}
          strokeWidth={1.5}
        />
      </button>

      {open && (
        <div className="px-4 pb-4 space-y-4 border-t border-steel/20 pt-4">
          {/* Наличие */}
          <div>
            <label className="text-steel text-xs uppercase tracking-wider mb-2 block">
              Наличие
            </label>
            <select
              value={filters.in_stock}
              onChange={(e) => update("in_stock", e.target.value)}
              className="input-field w-full text-sm"
            >
              <option value="">Все</option>
              <option value="true">В наличии</option>
              <option value="false">Под заказ</option>
            </select>
          </div>

          {/* Тип цены */}
          <div>
            <label className="text-steel text-xs uppercase tracking-wider mb-2 block">
              Тип цены
            </label>
            <select
              value={filters.price_type}
              onChange={(e) => update("price_type", e.target.value)}
              className="input-field w-full text-sm"
            >
              <option value="">Все</option>
              <option value="request">По запросу</option>
              <option value="fixed">Фиксированная</option>
            </select>
          </div>

          {/* Длина */}
          <div>
            <label className="text-steel text-xs uppercase tracking-wider mb-2 block">
              Длина (мм)
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="от"
                value={filters.length_min}
                onChange={(e) => update("length_min", e.target.value)}
                className="input-field w-full text-sm"
              />
              <input
                type="number"
                placeholder="до"
                value={filters.length_max}
                onChange={(e) => update("length_max", e.target.value)}
                className="input-field w-full text-sm"
              />
            </div>
          </div>

          {/* Толщина */}
          <div>
            <label className="text-steel text-xs uppercase tracking-wider mb-2 block">
              Толщина (мм)
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                step="0.1"
                placeholder="от"
                value={filters.thickness_min}
                onChange={(e) => update("thickness_min", e.target.value)}
                className="input-field w-full text-sm"
              />
              <input
                type="number"
                step="0.1"
                placeholder="до"
                value={filters.thickness_max}
                onChange={(e) => update("thickness_max", e.target.value)}
                className="input-field w-full text-sm"
              />
            </div>
          </div>

          {/* Марка стали */}
          <div>
            <label className="text-steel text-xs uppercase tracking-wider mb-2 block">
              Марка стали
            </label>
            <input
              type="text"
              placeholder="Например: Оц 1,0"
              value={filters.steel_grade}
              onChange={(e) => update("steel_grade", e.target.value)}
              className="input-field w-full text-sm"
            />
          </div>
        </div>
      )}
    </div>
  );
}
