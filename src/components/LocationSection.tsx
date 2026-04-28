import React from "react";

const LocationSection = () => {
  return (
    <section id="location" className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
            Наше розташування
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Де нас <span className="gradient-text">знайти</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Ми знаходимось у зручному місці з легким доступом та парковкою
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Map */}
          <div className="rounded-xl overflow-hidden border border-border card-shadow h-[400px] lg:h-[500px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2654.2758842573854!2d33.39047837649392!3d47.90166737119858!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40dbe30e9c8e8e8f%3A0x5c5e5e5e5e5e5e5e!2sSicheslavska%20St%2C%2027%2F2%2C%20Kryvyi%20Rih%2C%20Dnipropetrovsk%20Oblast%2C%2050106!5e0!3m2!1sen!2sua!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Location Info */}
          <div className="space-y-6">
            <div className="p-6 rounded-xl bg-card border border-border card-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2">Адреса</h3>
                  <p className="text-muted-foreground">
                    м. Кривий Ріг, Січеславська 27/2  район КРЕС
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border card-shadow">
              <h3 className="font-bold text-xl mb-4">Години роботи</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Понеділок - П'ятниця</span>
                  <span className="font-semibold">9:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Субота</span>
                  <span className="font-semibold">10:00 - 16:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Неділя</span>
                  <span className="font-semibold text-red-500">Вихідний</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 border border-primary/30">
              <p className="text-center font-medium">
              Телефони
              </p>
              <p className="text-center font-medium">
              +380 67 596 4996
              </p>
              <p className="text-center font-medium">
              +380 67 665 0173
              </p>
              <p className="text-center font-medium">
              Email        avtotochkakr@gmail.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;