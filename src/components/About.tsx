import { Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import aboutPhoto from "@/assets/about-photo.jpg";

const About = () => {
  return (
    <section id="sobre-mi" className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="order-2 md:order-1 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Sobre VERTE</h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                Soy un profesional creativo apasionado por la fotografía, el diseño y la comunicación visual.
                Mi misión es ayudarte a que tu marca sea vista, recordada y apreciada.
              </p>
              <p>
                Con experiencia en fotografía deportiva y de producto, gestión de redes sociales, marketing
                y diseño gráfico, cada proyecto es una oportunidad para contar una historia única a través
                de imágenes potentes y estrategias creativas.
              </p>
              <p className="font-medium text-foreground">
                En VERTE, no solo creo contenido visual. Creo conexiones que impulsan marcas.
              </p>
            </div>
            <Button
              variant="outline"
              className="mt-8 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              onClick={() => window.open("https://linkedin.com", "_blank")}
            >
              <Linkedin className="mr-2" size={20} />
              Conecta en LinkedIn
            </Button>
          </div>

          <div className="order-1 md:order-2 animate-slide-up">
            <div className="relative">
              <div className="absolute -inset-4 gradient-bg opacity-20 blur-2xl rounded-full"></div>
              <img
                src={aboutPhoto}
                alt="Profesional creativo VERTE"
                className="relative rounded-2xl shadow-lg w-full max-w-md mx-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
