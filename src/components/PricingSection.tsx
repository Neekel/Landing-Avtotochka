import React, { useState } from "react";

const PricingSection = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const pricingItems = [
    {
      category: "Діагностика",
      items: [
        { name: "Комп'ютерна діагностика", price: "від 300" },
        { name: "Діагностика підвіски", price: "від 400" },
        { name: "Перевірка гальмівної системи", price: "від 150" },
      ],
    },
    {
      category: "Технічне обслуговування",
      items: [
        { name: "Заміна масла + фільтр", price: "від 400" },
        { name: "Заміна гальмівних колодок", price: "від 600" },
        { name: "Заміна повітряного фільтра", price: "від 50" },
      ],
    },
   
    {
      category: "Ремонтні роботи",
      items: [
        { name: "Заміна амортизаторів", price: "від 800" },
        { name: "Заміна охолоджуючої рідини", price: "від 600" },
        { name: "Заміна ременя ГРМ", price: "від 1500" },
      ],
    },
  ];

  return (
    <section id="pricing" className="section-padding bg-card/30">
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
            Наші ціни
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Прозорі <span className="gradient-text">ціни</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Чесна вартість без прихованих платежів. Остаточна ціна залежить від
            марки автомобіля та складності робіт.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {pricingItems.map((category, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-card border border-border card-shadow"
            >
              <h3 className="text-xl font-bold mb-4 pb-4 border-b border-border gradient-text">
                {category.category}
              </h3>
              <ul className="space-y-4">
                {category.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div className="flex-1">
                      <div className="font-medium text-sm">{item.name}</div>
                      <div className="text-primary font-bold">
                        {item.price} грн
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center p-8 rounded-xl bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 border border-primary/30">
          <h3 className="text-2xl font-bold mb-2">Потрібна консультація?</h3>
          <p className="text-muted-foreground mb-4">
            Зателефонуйте нам для уточнення вартості робіт для вашого автомобіля
          </p>
          <button 
            onClick={() => setIsPopupOpen(true)}
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold text-lg"
          >
            Отримати консультацію
          </button>
        </div>

        {/* Popup Modal */}
        {isPopupOpen && (
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setIsPopupOpen(false)}
          >
            <div 
              className="bg-card border border-border rounded-2xl p-8 max-w-md w-full card-shadow animate-scale-in"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">Зв'яжіться з нами</h3>
                <p className="text-muted-foreground">Оберіть зручний спосіб зв'язку</p>
              </div>

              <div className="space-y-4">
                {/* Phone Button */}
                <a
                  href="tel:+380676650173"
                  className="flex items-center gap-4 p-4 rounded-xl border-2 border-border hover:border-primary bg-card hover:bg-primary/5 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold text-lg">Телефонувати</div>
                    <div className="text-sm text-muted-foreground">+38 (050) 123-45-67</div>
                  </div>
                  <svg className="w-6 h-6 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>

                {/* Viber Button */}
                <a
                  href="viber://chat?number=%2B380676650173"
                  className="flex items-center gap-4 p-4 rounded-xl border-2 border-border hover:border-primary bg-card hover:bg-primary/5 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-purple-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M11.398.002C9.473.028 5.331.344 2.788 2.717 1.197 4.29.453 6.513.394 9.149c-.06 2.635-.009 7.633 4.226 8.996l.962.003v2.14c0 .215.166.412.375.465.06.015.12.021.179.021.149 0 .296-.063.396-.179L8.8 18.24c4.683.015 8.312-.457 9.865-2.026 1.683-1.699 1.862-4.233 1.923-6.869.06-2.636-.108-4.915-1.698-6.488C17.28.495 14.044.003 11.398.002zm5.814 14.411c-1.375 1.388-4.582 1.715-8.681 1.7h-.01l-1.046-.001c-.276 0-.512.167-.601.398-.023.058-.04.12-.04.185v1.427l-1.663-1.733c-3.547-1.043-3.497-5.188-3.453-7.33.045-2.142.649-3.954 1.89-5.108C5.395 2.277 9.086 2.021 10.867 2h.542c2.32.028 5.145.431 6.748 1.932 1.252 1.173 1.454 3.032 1.401 5.329-.05 2.298-.199 4.19-1.346 5.152z"/>
                    </svg>
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold text-lg">Viber чат</div>
                    <div className="text-sm text-muted-foreground">Написати повідомлення</div>
                  </div>
                  <svg className="w-6 h-6 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>

              <button
                onClick={() => setIsPopupOpen(false)}
                className="mt-6 w-full px-4 py-3 border border-border rounded-lg hover:bg-card/50 transition-colors font-medium"
              >
                Закрити
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default PricingSection;