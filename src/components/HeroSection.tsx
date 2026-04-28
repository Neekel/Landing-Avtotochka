import React, { useState } from "react";

const HeroSection = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center section-padding pt-24"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in flex justify-center mb-6">
            <img 
              src="/logo.png" 
              alt="CTO Автоточка" 
              className="h-20 md:h-24 w-auto"
            />
          </div>

          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight animate-fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            Автоточка -{" "}
            <span className="gradient-text">ставимо точку в проблемах вашого авто</span>
          </h1>

          <p
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            Професійний ремонт та обслуговування автомобілів будь-якої складності.
            Якість, надійність та доступні ціни — все в одному місці.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            <button 
              onClick={() => setIsPopupOpen(true)}
              className="px-8 py-4 bg-gradient-to-r from-primary via-secondary to-accent text-primary-foreground rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 font-bold text-lg"
            >
              Записатися на сервіс
            </button>
            <a
              href="#pricing"
              className="px-8 py-4 border-2 border-primary text-primary bg-background hover:bg-primary/10 rounded-xl transition-all duration-300 font-bold text-lg"
            >
              Дізнатись ціни
            </a>
          </div>

          {/* Features */}
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="flex items-center justify-center gap-3 p-4 rounded-lg bg-card/50 border border-border">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-semibold">Досвідчені майстри</span>
            </div>
            <div className="flex items-center justify-center gap-3 p-4 rounded-lg bg-card/50 border border-border">
              <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span className="font-semibold">Гарантія на роботи</span>
            </div>
            <div className="flex items-center justify-center gap-3 p-4 rounded-lg bg-card/50 border border-border">
              <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-semibold">Швидке обслуговування</span>
            </div>
          </div>
        </div>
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
                  <div className="text-sm text-muted-foreground">+38 (067) 665-01-73</div>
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
    </section>
  );
};

export default HeroSection;