"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Search, Phone } from "lucide-react";
import { useRouter } from "next/navigation";

const navLinks = [
  { href: "/catalog", label: "Каталог" },
  { href: "/services", label: "Услуги" },
  { href: "/about", label: "О компании" },
  { href: "/contacts", label: "Контакты" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const router = useRouter();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/catalog?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-steel/20 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2 xs:gap-3 group min-h-[44px] min-w-[44px]">
            <div className="w-10 h-10 shrink-0 rounded-sm bg-primary flex items-center justify-center group-hover:bg-primary-light transition-colors">
              <span className="font-display font-bold text-white text-sm">М</span>
            </div>
            <div className="hidden xs:block">
              <div className="font-display font-bold text-primary text-lg leading-none">
                Ремесло
              </div>
              <div className="text-steel text-caption font-sans mt-0.5">
                Металлоконструкции
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-graphite hover:text-primary font-sans text-sm font-medium transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-graphite group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-3">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-graphite hover:text-primary transition-colors touch-manipulation"
              aria-label="Поиск"
            >
              <Search size={20} strokeWidth={1.5} />
            </button>

            <a
              href="tel:+70000000000"
              className="hidden md:flex items-center gap-2 text-graphite hover:text-primary text-sm font-medium transition-colors"
            >
              <Phone size={16} strokeWidth={1.5} />
              +7 (000) 000-00-00
            </a>

            <Link
              href="/contacts"
              className="hidden md:inline-flex btn-primary text-sm py-2 px-4"
            >
              Запросить цену
            </Link>

            <button
              className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center text-graphite hover:text-primary touch-manipulation"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Меню"
            >
              {mobileOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="pb-4 animate-slide-up">
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Поиск по названию или артикулу..."
                className="input-field flex-1"
                autoFocus
              />
              <button type="submit" className="btn-primary py-2 px-4 text-sm">
                Найти
              </button>
            </form>
          </div>
        )}
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-steel/20 animate-slide-up shadow-lg">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-3 min-h-[44px] flex items-center text-graphite hover:text-primary hover:bg-primary/5 rounded-sm transition-colors font-sans touch-manipulation"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-steel/20 mt-2">
              <a
                href="tel:+70000000000"
                className="flex items-center gap-2 px-4 py-3 min-h-[44px] text-graphite font-medium touch-manipulation"
              >
                <Phone size={16} strokeWidth={1.5} />
                +7 (000) 000-00-00
              </a>
              <Link
                href="/contacts"
                className="btn-primary w-full justify-center mt-2"
                onClick={() => setMobileOpen(false)}
              >
                Запросить цену
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
