import React from "react";

const ServicesSection = () => {
  const services = [
    {
      icon: "🔧",
      title: "Діагностика двигуна",
      description:
        "Комп'ютерна діагностика всіх систем автомобіля на професійному обладнанні",
    },
    {
      icon: "💧",
      title: "Заміна масла",
      description:
        "Заміна моторного масла та фільтрів з використанням якісних матеріалів",
    },
    {
      icon: "🛞",
      title: "Ремонт гальм",
      description:
        "Діагностика та ремонт гальмівної системи, заміна колодок та дисків",
    },
    {
      icon: "🔋",
      title: "Електрика",
      description:
        "Ремонт електрообладнання, заміна акумулятора, діагностика генератора",
    },
    {
      icon: "⚙️",
      title: "Ходова частина",
      description:
        "Діагностика та ремонт підвіски, заміна амортизаторів та сайлентблоків",
    },
  ];

  return (
    <section id="services" className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
            Наші послуги
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Повний спектр <span className="gradient-text">автопослуг</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Ми пропонуємо широкий вибір послуг для вашого автомобіля — від
            простого технічного обслуговування до складного ремонту
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 card-shadow hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-lg gradient-bg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 text-3xl">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;