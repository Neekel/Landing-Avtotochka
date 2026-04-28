const Footer = () => {
  return (
    <footer className="py-8 px-4 md:px-8 border-t border-border bg-card/50">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-black gradient-text">Автоточка</span>
            <span className="text-muted-foreground">Автосервіс</span>
          </div>
          <p className="text-muted-foreground text-sm text-center">
            © 2025 AvtoTochka. Усі права захищено.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              Політика конфіденційності
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              Умови використання
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
