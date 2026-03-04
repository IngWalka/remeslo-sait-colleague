import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getCategoryBySlug, getCategoryTree } from "@/lib/api";
import { CatalogContent } from "@/components/catalog/CatalogContent";

interface Props {
  params: { slug: string };
  searchParams: { q?: string; page?: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const cat = await getCategoryBySlug(params.slug);
    return {
      title: `${cat.name} — Каталог`,
      description: cat.description || `${cat.name}. Каталог металлоконструкций.`,
    };
  } catch {
    return { title: "Категория" };
  }
}

export default async function CategoryPage({ params, searchParams }: Props) {
  let category = null;
  let categories = [];

  try {
    [category, categories] = await Promise.all([
      getCategoryBySlug(params.slug),
      getCategoryTree(),
    ]);
  } catch {
    notFound();
  }

  if (!category) notFound();

  // Хлебные крошки из full_path
  const breadcrumbs = category.full_path.split(" / ").filter(Boolean);

  return (
    <div className="min-h-screen">
      {/* Шапка */}
      <div className="bg-primary border-b border-steel/20 py-6 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Хлебные крошки */}
          <nav className="flex items-center flex-wrap gap-1 text-sm text-white/60 mb-4">
            <Link href="/" className="hover:text-white transition-colors">Главная</Link>
            <ChevronRight size={14} strokeWidth={1.5} />
            <Link href="/catalog" className="hover:text-white transition-colors">Каталог</Link>
            {breadcrumbs.slice(0, -1).map((crumb, i) => (
              <span key={i} className="flex items-center gap-1">
                <ChevronRight size={14} strokeWidth={1.5} />
                <span className="text-white/60">{crumb}</span>
              </span>
            ))}
            <ChevronRight size={14} strokeWidth={1.5} />
            <span className="text-white/90">{category.name}</span>
          </nav>

          <div className="tag mb-3">
            {category.products_count > 0
              ? `${category.products_count} позиций`
              : "Подкатегории"}
          </div>
          <h1 className="font-display font-bold text-white text-3xl sm:text-4xl md:text-display-2">
            {category.name}
          </h1>
          {category.description && (
            <p className="text-white/70 mt-3 max-w-2xl">{category.description}</p>
          )}
          <div className="accent-line mt-4" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <CatalogContent
          categories={categories}
          initialCategory={params.slug}
          initialSearch={searchParams.q}
          initialPage={searchParams.page ? parseInt(searchParams.page) : 1}
        />
      </div>
    </div>
  );
}
