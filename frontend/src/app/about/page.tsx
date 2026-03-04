import { Metadata } from "next";
import { CheckCircle, Package, Layers, Wrench, Truck } from "lucide-react";

export const metadata: Metadata = {
  title: "О компании",
  description: "Торговый дом Ремесло — поставщик металлоконструкций и комплектующих для НВФ, кровли и внутренней отделки.",
};

const directions = [
  { icon: Layers, title: "НВФ", text: "Подсистемы, металлокассеты, линеарные панели, корзины для кондиционеров, доборные элементы" },
  { icon: Package, title: "Кровля", text: "Ограждения, снегозадержатели, ендовы, коньки, карнизные и торцевые планки" },
  { icon: CheckCircle, title: "Потолочные системы", text: "Стрингеры, реечные и кассетные потолки" },
  { icon: Truck, title: "Благоустройство", text: "Бордюры Г-образные, П-образные, ГУ-образные" },
  { icon: Wrench, title: "Прокат", text: "Решётки, рулоны, листы" },
];

const advantages = [
  "Широкий ассортимент: более 5000 наименований",
  "Чёткая структура каталога с удобной навигацией",
  "Технические спецификации и помощь в подборе",
  "Гибкие условия сотрудничества",
  "Нестандартные изделия по индивидуальным чертежам",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <div className="bg-primary border-b border-steel/20 py-8 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="tag mb-4">О компании</div>
          <h1 className="font-display font-bold text-white text-3xl sm:text-4xl md:text-display-2">
            Торговый дом
            <br />
            <span className="text-white/90">Ремесло</span>
          </h1>
          <div className="accent-line mt-6" />
          <p className="text-white/70 text-base sm:text-lg max-w-2xl mt-4 leading-relaxed">
            Партнёр в сфере металлоконструкций и фасадных систем
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mb-12 lg:mb-20">
          <div>
            <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl mb-4">О нас</h2>
            <div className="w-12 h-px bg-steel mb-6" />
            <div className="space-y-4 text-graphite leading-relaxed">
              <p>
                Торговый дом <strong className="text-primary">Ремесло</strong> — поставщик
                металлоконструкций и комплектующих для навесных вентилируемых фасадов, кровли и
                внутренней отделки. Наша целевая аудитория — B2B: строительные организации,
                подрядчики, дистрибьюторы и оптовые покупатели.
              </p>
              <p>
                Мы стремимся сделать работу с каталогом максимально удобной: каждый товар
                имеет подробное описание, характеристики и возможность быстро отправить заявку
                на коммерческое предложение.
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl mb-4">Наши преимущества</h2>
            <div className="w-12 h-px bg-steel mb-6" />
            <ul className="space-y-3">
              {advantages.map((adv) => (
                <li key={adv} className="flex items-start gap-3 text-graphite">
                  <CheckCircle size={18} className="text-graphite mt-0.5 shrink-0" strokeWidth={1.5} />
                  {adv}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Направления */}
        <div>
          <h2 className="font-display font-bold text-primary text-2xl sm:text-3xl mb-2">Направления</h2>
          <div className="accent-line" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {directions.map((dir) => (
              <div key={dir.title} className="card p-6">
                <div className="w-12 h-12 rounded-sm bg-graphite/10 border border-steel/20 flex items-center justify-center mb-4">
                  <dir.icon size={20} className="text-graphite" strokeWidth={1.5} />
                </div>
                <h3 className="font-sans font-bold text-primary text-base mb-2">{dir.title}</h3>
                <p className="text-graphite text-sm leading-relaxed">{dir.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
