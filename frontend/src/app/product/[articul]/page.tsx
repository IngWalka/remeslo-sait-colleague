import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductByArticul } from "@/lib/api";
import { ProductGallery } from "@/components/catalog/ProductGallery";
import { ProductCard } from "@/components/catalog/ProductCard";
import { LeadForm } from "@/components/ui/LeadForm";
import { ChevronRight, Download, Package, CheckCircle, XCircle } from "lucide-react";

interface Props {
  params: { articul: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const product = await getProductByArticul(params.articul);
    return {
      title: product.name,
      description: product.description || `${product.name}. Артикул: ${product.articul}.`,
    };
  } catch {
    return { title: "Товар не найден" };
  }
}

export default async function ProductPage({ params }: Props) {
  let product;
  try {
    product = await getProductByArticul(params.articul);
  } catch {
    notFound();
  }

  const specs = [
    { label: "Артикул", value: product.articul },
    product.length_mm && { label: "Длина", value: `${product.length_mm} мм` },
    product.width_mm && { label: "Ширина", value: `${product.width_mm} мм` },
    product.thickness_mm && { label: "Толщина", value: `${product.thickness_mm} мм` },
    product.diameter_mm && { label: "Диаметр", value: `${product.diameter_mm} мм` },
    product.weight_kg && { label: "Вес", value: `${product.weight_kg} кг` },
    product.steel_grade && { label: "Марка стали", value: product.steel_grade },
    product.coating && { label: "Покрытие / цвет", value: product.coating },
    product.unit && { label: "Ед. измерения", value: product.unit },
    ...Object.entries(product.specs || {}).map(([k, v]) => ({ label: k, value: String(v) })),
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <div className="min-h-screen">
      {/* Breadcrumbs */}
      <div className="bg-primary/5 border-b border-steel/20 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-1 sm:gap-2 text-sm text-steel overflow-x-auto pb-1 scrollbar-thin">
            <Link href="/" className="hover:text-primary transition-colors">Главная</Link>
            <ChevronRight size={14} strokeWidth={1.5} />
            <Link href="/catalog" className="hover:text-primary transition-colors">Каталог</Link>
            {product.breadcrumbs.map((bc) => (
              <span key={bc.id} className="flex items-center gap-2">
                <ChevronRight size={14} strokeWidth={1.5} />
                <Link
                  href={`/catalog/${bc.slug}`}
                  className="hover:text-primary transition-colors truncate max-w-[100px] sm:max-w-[120px]"
                >
                  {bc.name}
                </Link>
              </span>
            ))}
            <ChevronRight size={14} strokeWidth={1.5} />
            <span className="text-graphite truncate max-w-[120px] sm:max-w-[200px]">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Галерея */}
          <div>
            <ProductGallery images={product.images} productName={product.name} />
          </div>

          {/* Информация */}
          <div>
            {/* Артикул и название */}
            <div className="font-mono text-steel text-sm mb-2">{product.articul}</div>
            <h1 className="font-display font-bold text-primary text-xl sm:text-2xl md:text-3xl leading-tight mb-4">
              {product.name}
            </h1>

            {/* Наличие */}
            <div className="flex items-center gap-2 mb-6">
              {product.in_stock ? (
                <>
                  <CheckCircle size={16} className="text-graphite" strokeWidth={1.5} />
                  <span className="text-graphite text-sm font-medium">В наличии</span>
                </>
              ) : (
                <>
                  <XCircle size={16} className="text-steel" strokeWidth={1.5} />
                  <span className="text-steel text-sm font-medium">Под заказ</span>
                </>
              )}
              {product.stock_info && (
                <span className="text-steel text-xs">· {product.stock_info}</span>
              )}
            </div>

            {/* Цена */}
            <div className="card p-4 mb-6">
              <div className="flex items-baseline gap-3">
<span className="font-display font-bold text-primary text-3xl">
                    {product.price_display}
                </span>
                {product.price && (
                  <span className="text-steel text-sm">/ {product.unit}</span>
                )}
              </div>
            </div>

            {/* Кнопки */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <a
                href="#lead-form"
                className="btn-primary flex-1 justify-center"
              >
                Запросить цену
              </a>
              {product.pdf_spec && (
                <a
                  href={product.pdf_spec}
                  download
                  className="btn-outline flex-1 justify-center"
                >
                  <Download size={16} />
                  Спецификация PDF
                </a>
              )}
            </div>

            {/* Описание */}
            {product.description && (
              <div className="mb-6">
                <h3 className="font-sans font-semibold text-primary text-base mb-2">Описание</h3>
                <p className="text-graphite text-sm leading-relaxed">{product.description}</p>
              </div>
            )}

            {/* Характеристики */}
            {specs.length > 0 && (
              <div>
                <h3 className="font-sans font-semibold text-primary text-base mb-3">
                  Технические характеристики
                </h3>
                <div className="space-y-1">
                  {specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-start justify-between py-2 border-b border-steel/10 last:border-0 gap-4"
                    >
                      <span className="text-steel text-sm">{spec.label}</span>
                      <span className="text-graphite text-sm font-medium text-right">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Форма заявки */}
        <div id="lead-form" className="mt-16 max-w-2xl mx-auto">
          <LeadForm productId={product.id} />
        </div>

        {/* Похожие товары */}
        {product.related_products.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display font-bold text-primary text-2xl mb-2">Похожие товары</h2>
            <div className="accent-line" />
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {product.related_products.slice(0, 4).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
