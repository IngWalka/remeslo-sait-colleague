import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle, Package, Layers, Wrench, Phone } from "lucide-react";
import { getCategoryTree, getFeaturedProducts } from "@/lib/api";
import { ProductCard } from "@/components/catalog/ProductCard";
import { LeadForm } from "@/components/ui/LeadForm";

export const metadata: Metadata = {
  title: "Металлоконструкции и фасадные системы | Ремесло",
  description:
    "Каталог металлоконструкций и НВФ. 5000+ наименований. Оптовые поставки для B2B.",
};

const advantages = [
  { icon: Package, title: "5000+ наименований", text: "Широкий ассортимент металлоконструкций с техническими характеристиками" },
  { icon: Layers, title: "Вся номенклатура НВФ", text: "Подсистемы, металлокассеты, линеарные панели, доборные элементы" },
  { icon: Wrench, title: "Нестандартные изделия", text: "Производство по чертежам и техническим заданиям заказчика" },
  { icon: CheckCircle, title: "Для профессионалов", text: "B2B-поставки строительным компаниям и подрядчикам" },
];

const catalogSections = [
  { slug: "nvf", label: "НВФ", desc: "Подсистемы, металлокассеты, линеарные панели" },
  { slug: "krovlya", label: "Кровля", desc: "Ограждения, снегозадержатели, ендовы" },
  { slug: "potolki", label: "Потолочные системы", desc: "Стрингеры, рейки, кассеты" },
  { slug: "blagoustrojstvo", label: "Благоустройство", desc: "Бордюры, ограждения" },
  { slug: "listovoj-metall", label: "Листовой металл", desc: "Листы, рулоны, решётки" },
  { slug: "uslugi", label: "Услуги", desc: "Резка, гибка, перфорация, доставка" },
];

/** Берёт из дерева категорий карточки для главной: детей "Продукция" + корень "Услуги", без дублирующего родителя */
function getCatalogCardsFromTree(tree: { name?: string; slug?: string; description?: string; children?: unknown[] }[]) {
  if (!tree?.length) return [];
  const cards: { slug: string; name: string; description?: string }[] = [];
  for (const root of tree) {
    const isProdukciya = /продукция|produkciya/i.test(root.name || "") || /продукция|produkciya/i.test(root.slug || "");
    if (isProdukciya && root.children?.length) {
      for (const child of root.children as { slug?: string; name?: string; description?: string }[]) {
        if (child?.slug && child?.name) {
          cards.push({ slug: child.slug, name: child.name, description: child.description });
        }
      }
    } else {
      if (root.slug && root.name) {
        cards.push({ slug: root.slug, name: root.name, description: root.description });
      }
    }
  }
  return cards;
}

export default async function HomePage() {
  let featuredProducts = [];
  let categories = [];
  let catalogCards: { slug: string; name: string; description?: string }[] = [];

  try {
    [featuredProducts, categories] = await Promise.all([
      getFeaturedProducts(),
      getCategoryTree(),
    ]);
    catalogCards = getCatalogCardsFromTree(categories);
  } catch {
    // Сервер недоступен при первом запуске
  }

  return (
    <div className="min-h-screen">
      {/* ── Hero ───────────────────────────────────── */}
      <section className="relative min-h-[70vh] sm:min-h-[80vh] lg:min-h-[90vh] flex items-center overflow-hidden">
        {/* Фоновый паттерн */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, #737D8C 0px, #737D8C 1px, transparent 1px, transparent 60px), repeating-linear-gradient(90deg, #737D8C 0px, #737D8C 1px, transparent 1px, transparent 60px)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="max-w-3xl">
            <div className="tag mb-6">Торговый дом · B2B поставки</div>
            <h1 className="font-display font-black text-white mb-4 sm:mb-6 leading-tight text-3xl xs:text-4xl sm:text-5xl lg:text-display-1">
              Металлоконструкции
              <br />
              <span className="text-white/90">для профессионалов</span>
            </h1>
            <p className="text-white/80 text-base sm:text-lg md:text-xl font-sans mb-6 sm:mb-10 max-w-2xl leading-relaxed">
              Надёжный поставщик металлопродукции для строительства. Более 5000 наименований:
              НВФ, кровля, потолочные системы, листовой металл.
            </p>
            <div className="flex flex-col xs:flex-row flex-wrap gap-3 sm:gap-4">
              <Link href="/catalog" className="btn-primary text-base py-3 px-8 w-full xs:w-auto">
                Перейти в каталог
                <ArrowRight size={18} />
              </Link>
              <Link href="/contacts" className="btn-outline border-white text-white hover:bg-white hover:text-primary text-base py-3 px-8 w-full xs:w-auto">
                Запросить цену
              </Link>
            </div>

            {/* Счётчики */}
            <div className="flex flex-wrap gap-6 sm:gap-8 mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-white/20">
              {[
                { value: "5000+", label: "наименований" },
                { value: "B2B", label: "фокус" },
                { value: "5", label: "уровней каталога" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display font-bold text-white text-2xl sm:text-3xl">{stat.value}</div>
                  <div className="text-steel text-sm font-sans">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Разделы каталога ──────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-12">
            <h2 className="section-title text-4xl md:text-display-2 text-white">Каталог продукции</h2>
            <div className="accent-line" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {(catalogCards.length > 0 ? catalogCards : catalogSections).map((cat: { slug: string; name?: string; label?: string; description?: string; desc?: string }) => (
              <Link
                key={cat.slug || cat.id}
                href={`/catalog/${cat.slug || cat.id}`}
                className="card p-6 hover:scale-[1.02] transition-transform group text-center bg-white/5 border-white/10 hover:border-steel/50"
              >
                <div className="w-10 h-10 mx-auto mb-3 rounded-sm bg-white/10 border border-steel/30 flex items-center justify-center group-hover:border-steel transition-colors">
                  <Package size={18} className="text-steel" strokeWidth={1.5} />
                </div>
                <div className="font-sans font-semibold text-white text-sm mb-1">
                  {cat.name ?? cat.label}
                </div>
                <div className="text-steel text-xs">
                  {cat.description ?? cat.desc ?? ""}
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/catalog" className="btn-outline">
              Весь каталог <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Преимущества ─────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-12">
            <h2 className="section-title text-4xl">Почему выбирают нас</h2>
            <div className="accent-line" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((adv) => (
              <div key={adv.title} className="card p-6">
                <div className="w-12 h-12 rounded-sm bg-graphite/10 border border-steel/20 flex items-center justify-center mb-4">
                  <adv.icon size={22} className="text-graphite" strokeWidth={1.5} />
                </div>
                <h3 className="font-sans font-bold text-primary text-base mb-2">{adv.title}</h3>
                <p className="text-graphite text-sm leading-relaxed">{adv.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Рекомендуемые товары ──────────────────── */}
      {featuredProducts.length > 0 && (
        <section className="py-12 sm:py-16 lg:py-20 bg-primary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="mb-12">
              <h2 className="section-title text-4xl text-white">Популярные позиции</h2>
              <div className="accent-line" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA / Форма заявки ────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-primary to-primary-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title text-4xl md:text-display-2 text-white">
                Нужна консультация
                <br />
                или прайс?
              </h2>
              <div className="accent-line" />
              <p className="text-white/70 text-base mb-8 leading-relaxed">
                Оставьте заявку — мы подберём позиции из каталога и подготовим
                коммерческое предложение в кратчайшие сроки.
              </p>
              <a
                href="tel:+70000000000"
                className="flex items-center gap-3 text-white hover:text-steel transition-colors group"
              >
                <div className="w-10 h-10 rounded-sm bg-white/10 border border-steel/30 flex items-center justify-center group-hover:border-steel transition-colors">
                  <Phone size={18} className="text-steel" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="font-semibold text-white">+7 (000) 000-00-00</div>
                  <div className="text-xs text-white/50">Пн–Пт, 9:00–18:00</div>
                </div>
              </a>
            </div>
            <div>
              <LeadForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
