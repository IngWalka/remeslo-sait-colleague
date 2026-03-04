"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getProducts, searchProducts } from "@/lib/api";
import { ProductCard } from "./ProductCard";
import { CategoryTree } from "./CategoryTree";
import { ProductFilters } from "./ProductFilters";
import type { Category, ProductList, PaginatedResponse } from "@/types";
import { Search, SlidersHorizontal, X, ChevronLeft, ChevronRight } from "lucide-react";
import clsx from "clsx";

interface Props {
  categories: Category[];
  initialSearch?: string;
  initialCategory?: string;
  initialPage?: number;
}

export function CatalogContent({ categories, initialSearch, initialCategory, initialPage = 1 }: Props) {
  const router = useRouter();
  const searchParamsHook = useSearchParams();

  const [query, setQuery] = useState(initialSearch || "");
  const [searchInput, setSearchInput] = useState(initialSearch || "");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || "");
  const [page, setPage] = useState(initialPage);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filters, setFilters] = useState<Record<string, string>>({});

  const [data, setData] = useState<PaginatedResponse<ProductList> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (filtersOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [filtersOpen]);

  useEffect(() => {
    setLoading(true);
    const params = {
      page,
      ...(selectedCategory ? { category: selectedCategory } : {}),
      ...filters,
    };

    const fetchData = query
      ? searchProducts(query, page)
      : getProducts(params);

    fetchData
      .then(setData)
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, [query, selectedCategory, page, filters]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setQuery(searchInput);
    setPage(1);
  }

  function handleCategorySelect(slug: string) {
    setSelectedCategory(slug === selectedCategory ? "" : slug);
    setQuery("");
    setSearchInput("");
    setPage(1);
  }

  function handleFiltersChange(newFilters: Record<string, string>) {
    setFilters(newFilters);
    setPage(1);
  }

  const totalPages = data ? Math.ceil(data.count / 24) : 0;

  return (
    <div className="flex gap-6 lg:gap-8">
      {/* Боковая панель (desktop) */}
      <aside className="hidden lg:block w-72 shrink-0">
        <div className="sticky top-24">
          <CategoryTree
            categories={categories}
            selected={selectedCategory}
            onSelect={handleCategorySelect}
          />
          <div className="mt-6">
            <ProductFilters onChange={handleFiltersChange} />
          </div>
        </div>
      </aside>

      {/* Основной контент */}
      <div className="flex-1 min-w-0">
        {/* Строка поиска и управление */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <form onSubmit={handleSearch} className="flex gap-2 flex-1">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-steel" strokeWidth={1.5} />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Поиск по названию или артикулу..."
                className="input-field w-full pl-9"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => { setSearchInput(""); setQuery(""); setPage(1); }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-steel hover:text-graphite"
                >
                  <X size={16} />
                </button>
              )}
            </div>
            <button type="submit" className="btn-primary py-2 px-4 text-sm shrink-0">
              Найти
            </button>
          </form>

          {/* Фильтры (мобайл/планшет) */}
          <button
            className="lg:hidden btn-outline py-2 px-4 text-sm min-h-[44px]"
            onClick={() => setFiltersOpen(!filtersOpen)}
          >
            <SlidersHorizontal size={16} />
            Фильтры
          </button>
        </div>

        {/* Drawer фильтров и категорий для мобайла/планшета */}
        {filtersOpen && (
          <div
            className="lg:hidden fixed inset-0 z-50 flex"
            role="dialog"
            aria-modal="true"
            aria-label="Фильтры и категории"
          >
            <div
              className="absolute inset-0 bg-primary/60 backdrop-blur-sm"
              onClick={() => setFiltersOpen(false)}
              aria-hidden="true"
            />
            <aside className="relative w-full max-w-sm ml-auto bg-white shadow-2xl overflow-y-auto animate-slide-up">
              <div className="sticky top-0 bg-white border-b border-steel/20 flex items-center justify-between p-4 z-10">
                <h3 className="font-sans font-semibold text-primary">Фильтры и категории</h3>
                <button
                  onClick={() => setFiltersOpen(false)}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center text-graphite hover:text-primary rounded-sm"
                  aria-label="Закрыть"
                >
                  <X size={20} strokeWidth={1.5} />
                </button>
              </div>
              <div className="p-4 space-y-6">
                <CategoryTree
                  categories={categories}
                  selected={selectedCategory}
                  onSelect={(slug) => { handleCategorySelect(slug); }}
                />
                <ProductFilters onChange={handleFiltersChange} />
              </div>
              <div className="sticky bottom-0 p-4 bg-white border-t border-steel/20">
                <button
                  onClick={() => setFiltersOpen(false)}
                  className="btn-primary w-full"
                >
                  Показать результаты
                </button>
              </div>
            </aside>
          </div>
        )}

        {/* Активные фильтры */}
        {(selectedCategory || query) && (
          <div className="flex flex-wrap gap-2 mb-4">
            {query && (
              <span className="tag flex items-center gap-2">
                Поиск: «{query}»
                <button onClick={() => { setQuery(""); setSearchInput(""); }}>
                  <X size={12} />
                </button>
              </span>
            )}
            {selectedCategory && (
              <span className="tag flex items-center gap-2">
                Категория: {selectedCategory}
                <button onClick={() => setSelectedCategory("")}>
                  <X size={12} />
                </button>
              </span>
            )}
          </div>
        )}

        {/* Результаты */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="card aspect-square animate-pulse bg-steel/10" />
            ))}
          </div>
        ) : !data || data.results.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-steel text-lg">Ничего не найдено</p>
            <p className="text-steel/70 text-sm mt-2">
              Попробуйте изменить параметры поиска
            </p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-4">
              <span className="text-steel text-sm">
                Найдено: <span className="text-graphite font-semibold">{data.count}</span> позиций
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
              {data.results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Пагинация */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className={clsx(
                    "p-2 border rounded-sm transition-colors",
                    page === 1
                      ? "border-steel/20 text-steel cursor-not-allowed"
                      : "border-steel/30 text-graphite hover:border-graphite"
                  )}
                >
                  <ChevronLeft size={18} />
                </button>

                {Array.from({ length: Math.min(7, totalPages) }, (_, i) => {
                  const p = i + 1;
                  return (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={clsx(
                        "w-9 h-9 text-sm border rounded-sm transition-colors",
                        p === page
                          ? "bg-primary border-primary text-white font-bold"
                          : "border-steel/30 text-graphite hover:border-graphite"
                      )}
                    >
                      {p}
                    </button>
                  );
                })}

                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className={clsx(
                    "p-2 border rounded-sm transition-colors",
                    page === totalPages
                      ? "border-steel/20 text-steel cursor-not-allowed"
                      : "border-steel/30 text-graphite hover:border-graphite"
                  )}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
