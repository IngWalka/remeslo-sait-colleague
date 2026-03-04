import { Metadata } from "next";
import { Suspense } from "react";
import { getCategoryTree } from "@/lib/api";
import { CatalogContent } from "@/components/catalog/CatalogContent";

export const metadata: Metadata = {
  title: "Каталог металлоконструкций",
  description: "Более 5000 наименований металлоконструкций, НВФ, кровли и фасадных систем.",
};

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: { q?: string; category?: string; page?: string };
}) {
  let categories = [];
  try {
    categories = await getCategoryTree();
  } catch {}

  return (
    <div className="min-h-screen">
      {/* Шапка */}
      <div className="bg-primary border-b border-steel/20 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="tag mb-4">Каталог продукции</div>
          <h1 className="font-display font-bold text-white text-3xl sm:text-4xl md:text-display-2">
            Металлоконструкции
          </h1>
          <div className="accent-line mt-4" />
          <p className="text-white/70 max-w-xl">
            Более 5000 наименований для строительства, фасадных и кровельных систем
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <Suspense fallback={<div className="text-steel">Загрузка...</div>}>
          <CatalogContent
            categories={categories}
            initialSearch={searchParams.q}
            initialCategory={searchParams.category}
            initialPage={searchParams.page ? parseInt(searchParams.page) : 1}
          />
        </Suspense>
      </div>
    </div>
  );
}
