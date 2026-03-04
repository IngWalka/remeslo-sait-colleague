import { Metadata } from "next";
import Link from "next/link";
import { Wrench, Layers, Ruler, Truck, ArrowRight, MessageSquare } from "lucide-react";

export const metadata: Metadata = {
  title: "Услуги",
  description: "Полный цикл поставок и изготовление металлоконструкций под заказ.",
};

const services = [
  {
    icon: Wrench,
    title: "Нестандартные изделия",
    desc: "Производство металлоконструкций по вашим чертежам и техническим заданиям. Профили нестандартных сечений, металлокассеты сложной формы, доборные элементы под конкретный объект.",
    details: ["Минимальные партии обсуждаются индивидуально", "Работа с чертежами заказчика", "Сложные формы и нестандартные размеры"],
  },
  {
    icon: Layers,
    title: "Подбор комплектации",
    desc: "Помощь в подборе подсистемы НВФ, расчёте количества и выборе комплектующих для вашего проекта.",
    details: ["Консультация по телефону", "После получения заявки с сайта", "Подбор по объекту"],
  },
  {
    icon: Ruler,
    title: "Резка и обработка",
    desc: "Резка листового металла в размер, гибка, перфорация.",
    details: ["Уточняйте возможности по запросу", "Точные размеры по чертежу", "Короткие сроки исполнения"],
  },
  {
    icon: Truck,
    title: "Доставка",
    desc: "Организация доставки по России. Самовывоз со склада.",
    details: ["Условия в коммерческом предложении", "Самовывоз со склада", "Доставка по России"],
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <div className="bg-primary border-b border-steel/20 py-8 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="tag mb-4">Услуги</div>
          <h1 className="font-display font-bold text-white text-3xl sm:text-4xl md:text-display-2">
            Полный цикл
            <br />
            <span className="text-white/90">поставок</span>
          </h1>
          <div className="accent-line mt-6" />
          <p className="text-white/70 text-base sm:text-lg max-w-2xl mt-4">
            Помимо продажи готовой продукции, оказываем услуги по изготовлению металлоконструкций
            по индивидуальным параметрам
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {services.map((svc) => (
            <div key={svc.title} className="card p-6 sm:p-8">
              <div className="w-14 h-14 rounded-sm bg-graphite/10 border border-steel/20 flex items-center justify-center mb-6">
                <svc.icon size={24} className="text-graphite" strokeWidth={1.5} />
              </div>
              <h3 className="font-display font-bold text-primary text-xl mb-3">{svc.title}</h3>
              <p className="text-graphite text-sm mb-4 leading-relaxed">{svc.desc}</p>
              <ul className="space-y-1.5">
                {svc.details.map((d) => (
                  <li key={d} className="flex items-center gap-2 text-steel text-caption">
                    <div className="w-1 h-1 rounded-full bg-graphite" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="card p-6 sm:p-10 text-center bg-gradient-to-br from-primary to-primary-light">
          <MessageSquare size={40} className="text-steel mx-auto mb-4" strokeWidth={1.5} />
          <h2 className="font-display font-bold text-white text-2xl sm:text-3xl mb-3">
            Оставьте заявку
          </h2>
          <p className="text-white/70 max-w-md mx-auto mb-6 text-sm">
            Мы подготовим коммерческое предложение в кратчайшие сроки
          </p>
          <Link href="/contacts" className="btn-primary inline-flex">
            Запросить КП <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
