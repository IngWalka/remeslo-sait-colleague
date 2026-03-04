import { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { LeadForm } from "@/components/ui/LeadForm";

export const metadata: Metadata = {
  title: "Контакты",
  description: "Свяжитесь с торговым домом Ремесло. Запросите коммерческое предложение.",
};

const contacts = [
  { icon: Phone, label: "Телефон", value: "+7 (000) 000-00-00", href: "tel:+70000000000" },
  { icon: Mail, label: "Email", value: "info@remeslo.ru", href: "mailto:info@remeslo.ru" },
  { icon: MapPin, label: "Адрес", value: "Город, улица, дом", href: null },
  { icon: Clock, label: "Режим работы", value: "Пн–Пт, 9:00–18:00", href: null },
];

export default function ContactsPage() {
  return (
    <div className="min-h-screen">
      <div className="bg-primary border-b border-steel/20 py-8 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="tag mb-4">Контакты</div>
          <h1 className="font-display font-bold text-white text-3xl sm:text-4xl md:text-display-2">
            Свяжитесь
            <br />
            <span className="text-white/90">с нами</span>
          </h1>
          <div className="accent-line mt-6" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Контакты */}
          <div>
            <h2 className="font-display font-bold text-primary text-2xl mb-6">
              Наши контакты
            </h2>
            <div className="space-y-4 mb-10">
              {contacts.map((c) => (
                <div key={c.label} className="card p-4 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-graphite/10 border border-steel/20 flex items-center justify-center shrink-0">
                    <c.icon size={18} className="text-graphite" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="text-steel text-caption mb-0.5">{c.label}</div>
                    {c.href ? (
                      <a href={c.href} className="text-primary font-medium hover:text-graphite transition-colors">
                        {c.value}
                      </a>
                    ) : (
                      <div className="text-graphite font-medium">{c.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Карта заглушка */}
            <div className="card h-64 flex items-center justify-center bg-steel/10">
              <div className="text-center text-steel">
                <MapPin size={40} className="mx-auto mb-2" strokeWidth={1.5} />
                <p className="text-sm">Карта будет добавлена</p>
              </div>
            </div>
          </div>

          {/* Форма */}
          <div>
            <h2 className="font-display font-bold text-primary text-2xl mb-6">
              Отправить заявку
            </h2>
            <LeadForm />
          </div>
        </div>
      </div>
    </div>
  );
}
