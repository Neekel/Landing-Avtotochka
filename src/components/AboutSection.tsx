import { Award, Users, Cog, ThumbsUp } from "lucide-react";

const AboutSection = () => {
  const stats = [
    { icon: Award, value: "10+", label: "Років досвіду" },
    { icon: Users, value: "10 000+", label: "Задоволених клієнтів" },
    { icon: Cog, value: "50 000+", label: "Виконаних робіт" },
    { icon: ThumbsUp, value: "98%", label: "Позитивних відгуків" },
  ];

  return (
    <section id="about" className="section-padding bg-card/30">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="animate-slide-in-left">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
              Про нас
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Автосервіс <span className="gradient-text">Автоточка</span> — ваш
              надійний партнер
            </h2>
            <p className="text-muted-foreground text-lg mb-6">
              Вже понад 10 років ми надаємо професійні послуги з ремонту та
              обслуговування автомобілів. Наша команда складається з
              висококваліфікованих спеціалістів, які постійно вдосконалюють свої
              навички та використовують найсучасніше обладнання.
            </p>
            <p className="text-muted-foreground text-lg mb-8">
              Ми цінуємо довіру кожного клієнта та гарантуємо якість усіх
              виконаних робіт. Прозора ціна, чесний підхід та увага до деталей —
              ось що відрізняє нас від інших.
            </p>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="font-medium">Сучасне обладнання</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-secondary" />
                <span className="font-medium">Оригінальні запчастини</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-accent" />
                <span className="font-medium">Гарантія якості</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-card border border-border card-shadow hover:border-primary/50 transition-all duration-300"
              >
                <stat.icon className="w-10 h-10 text-primary mb-4" />
                <div className="text-3xl md:text-4xl font-black gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;