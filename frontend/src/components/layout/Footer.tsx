import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

const catalogLinks = [
  { href: "/catalog?category=nvf", label: "НВФ и фасадные системы" },
  { href: "/catalog?category=krovlya", label: "Кровля" },
  { href: "/catalog?category=potolki", label: "Потолочные системы" },
  { href: "/catalog?category=blagoustrojstvo", label: "Благоустройство" },
  { href: "/catalog?category=listovoj-metall", label: "Листовой металл" },
];

export function Footer() {
  return (
    <footer className="bg-primary border-t border-steel/20 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          <div className="md:col-span-1">
            <div className="font-display font-bold text-white text-2xl mb-1">Ремесло</div>
            <div className="text-steel text-sm mb-4">Металлоконструкции</div>
            <p className="text-steel text-sm leading-relaxed">
              Поставщик металлоконструкций и комплектующих для навесных вентилируемых
              фасадов, кровли и внутренней отделки.
            </p>
            <div className="w-12 h-px bg-steel/40 mt-6" />
          </div>

          <div>
            <h4 className="font-sans font-semibold text-white text-sm mb-4 uppercase tracking-widest">
              Каталог
            </h4>
            <ul className="space-y-2">
              {catalogLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-steel hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans font-semibold text-white text-sm mb-4 uppercase tracking-widest">
              Компания
            </h4>
            <ul className="space-y-2">
              {[
                { href: "/about", label: "О нас" },
                { href: "/services", label: "Услуги" },
                { href: "/contacts", label: "Контакты" },
                { href: "/legal/privacy", label: "Политика конфиденциальности" },
                { href: "/legal/offer", label: "Публичная оферта" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-steel hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans font-semibold text-white text-sm mb-4 uppercase tracking-widest">
              Контакты
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+70000000000"
                  className="flex items-start gap-3 text-steel hover:text-white text-sm transition-colors"
                >
                  <Phone size={14} className="mt-0.5 shrink-0 text-steel" strokeWidth={1.5} />
                  +7 (000) 000-00-00
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@remeslo.ru"
                  className="flex items-start gap-3 text-steel hover:text-white text-sm transition-colors"
                >
                  <Mail size={14} className="mt-0.5 shrink-0 text-steel" strokeWidth={1.5} />
                  info@remeslo.ru
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-steel text-sm">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-steel" strokeWidth={1.5} />
                  Адрес: Город, улица, дом
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-steel/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-steel/70 text-caption">
            © {new Date().getFullYear()} Ремесло. Все права защищены.
          </p>
          <p className="text-steel/50 text-caption">
            5000+ наименований металлоконструкций и фасадных систем
          </p>
        </div>
      </div>
    </footer>
  );
}
