import { Megaphone, Camera, Share2, Video, Palette } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const services = [
  {
    icon: Megaphone,
    title: "Publicidad y Marketing",
    description: "Estrategias visuales y campañas creativas que impulsan tu marca.",
  },
  {
    icon: Camera,
    title: "Fotografía Deportiva y de Producto",
    description: "Imágenes potentes que capturan movimiento, energía y detalle.",
  },
  {
    icon: Share2,
    title: "Gestión de Redes Sociales",
    description: "Planificación, estética y crecimiento orgánico para tu presencia digital.",
  },
  {
    icon: Video,
    title: "Creación de Contenido y Video",
    description: "Producción visual coherente con la identidad de tu marca.",
  },
  {
    icon: Palette,
    title: "Diseño Gráfico",
    description: "Branding, cartelería, identidad visual y diseño para redes.",
  },
];

const Services = () => {
  return (
    <section id="servicios" className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Servicios</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            En VERTE transformo ideas en imágenes que comunican, inspiran y conectan.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="hover-lift border-border bg-card transition-all duration-300 hover:shadow-glow"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center mb-4">
                  <service.icon className="text-white" size={24} />
                </div>
                <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                <CardDescription className="text-base">{service.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
