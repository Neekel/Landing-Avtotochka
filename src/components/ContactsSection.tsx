import React from "react";

const ContactsSection = () => {
  return (
    <section id="contacts" className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Зв'яжіться з <span className="gradient-text">нами</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Ми завжди раді допомогти вам. Зателефонуйте, напишіть або завітайте
            до нас особисто.
          </p>
        </div>

        {/* CTA */}
        <div className="bg-card rounded-2xl p-8 md:p-12 border border-border card-shadow">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Готові записатися на сервіс?
              </h3>
              <p className="text-muted-foreground mb-6">
                Залиште заявку і ми зв'яжемося з вами протягом 15 хвилин для
                уточнення деталей та підбору зручного часу.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="tel:+380676650173"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary via-secondary to-accent text-primary-foreground rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 font-bold text-lg"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Зателефонувати
                </a>
                <a
                  href="viber://chat?number=%2B380676650173"
                  className="inline-flex items-center gap-2 px-8 py-4 border-2 border-primary text-primary bg-background hover:bg-primary/10 rounded-xl transition-all duration-300 font-bold text-lg"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M11.398.002C9.473.028 5.331.344 2.788 2.717 1.197 4.29.453 6.513.394 9.149c-.06 2.635-.009 7.633 4.226 8.996l.962.003v2.14c0 .215.166.412.375.465.06.015.12.021.179.021.149 0 .296-.063.396-.179L8.8 18.24c4.683.015 8.312-.457 9.865-2.026 1.683-1.699 1.862-4.233 1.923-6.869.06-2.636-.108-4.915-1.698-6.488C17.28.495 14.044.003 11.398.002zm5.814 14.411c-1.375 1.388-4.582 1.715-8.681 1.7h-.01l-1.046-.001c-.276 0-.512.167-.601.398-.023.058-.04.12-.04.185v1.427l-1.663-1.733c-3.547-1.043-3.497-5.188-3.453-7.33.045-2.142.649-3.954 1.89-5.108C5.395 2.277 9.086 2.021 10.867 2h.542c2.32.028 5.145.431 6.748 1.932 1.252 1.173 1.454 3.032 1.401 5.329-.05 2.298-.199 4.19-1.346 5.152z"/>
                  </svg>
                  Viber
                </a>
              </div>
            </div>
            <div className="bg-muted rounded-xl p-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="font-medium">Зараз відкрито</span>
                </div>
                <p className="text-muted-foreground text-sm">
                  Ми працюємо і готові прийняти ваш автомобіль. Середній час
                  очікування — 30 хвилин.
                </p>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-1">
                    Безкоштовна консультація
                  </p>
                  <a
                    href="tel:+380676650173"
                    className="text-2xl font-bold gradient-text hover:opacity-80 transition-opacity"
                  >
                    +38 (067) 665-01-73
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactsSection;