import { Instagram, Linkedin, Youtube } from "lucide-react";

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-gradient-subtle py-12 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo y eslogan */}
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-2">VERTE</h3>
            <p className="text-muted-foreground">Haz que te vean. Hazlo con VERTE.</p>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h4 className="font-semibold mb-4">Enlaces rápidos</h4>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => scrollToSection("inicio")}
                className="text-muted-foreground hover:text-primary transition-colors text-left"
              >
                Inicio
              </button>
              <button
                onClick={() => scrollToSection("servicios")}
                className="text-muted-foreground hover:text-primary transition-colors text-left"
              >
                Servicios
              </button>
              <button
                onClick={() => scrollToSection("portfolio")}
                className="text-muted-foreground hover:text-primary transition-colors text-left"
              >
                Portfolio
              </button>
              <button
                onClick={() => scrollToSection("contacto")}
                className="text-muted-foreground hover:text-primary transition-colors text-left"
              >
                Contacto
              </button>
            </div>
          </div>

          {/* Redes sociales */}
          <div>
            <h4 className="font-semibold mb-4">Sígueme</h4>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center hover:opacity-80 transition-opacity"
              >
                <Instagram className="text-white" size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center hover:opacity-80 transition-opacity"
              >
                <Linkedin className="text-white" size={20} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center hover:opacity-80 transition-opacity"
              >
                <Youtube className="text-white" size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center pt-8 border-t border-border">
          <p className="text-muted-foreground">© 2025 VERTE. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
