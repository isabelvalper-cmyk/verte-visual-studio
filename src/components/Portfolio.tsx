import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import portfolioSports from "@/assets/portfolio-sports-1.jpg";
import portfolioProduct from "@/assets/portfolio-product-1.jpg";
import portfolioSocial from "@/assets/portfolio-social-1.jpg";
import portfolioDesign from "@/assets/portfolio-design-1.jpg";

const portfolioItems = [
  {
    id: 1,
    category: "sports",
    image: portfolioSports,
    title: "Fotografía Deportiva",
    description: "Capturando la energía y el movimiento del deporte profesional",
  },
  {
    id: 2,
    category: "product",
    image: portfolioProduct,
    title: "Fotografía de Producto",
    description: "Elegancia y detalle en cada toma de producto",
  },
  {
    id: 3,
    category: "social",
    image: portfolioSocial,
    title: "Contenido para Redes Sociales",
    description: "Estrategia visual coherente y atractiva",
  },
  {
    id: 4,
    category: "design",
    image: portfolioDesign,
    title: "Diseño Gráfico",
    description: "Identidad de marca profesional y memorable",
  },
];

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredItems =
    selectedCategory === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory);

  return (
    <section id="portfolio" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Portfolio</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Una muestra de proyectos que reflejan creatividad, profesionalidad y pasión por lo visual.
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full" onValueChange={setSelectedCategory}>
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-5 mb-12">
            <TabsTrigger value="all">Todo</TabsTrigger>
            <TabsTrigger value="sports">Deporte</TabsTrigger>
            <TabsTrigger value="product">Producto</TabsTrigger>
            <TabsTrigger value="social">Redes</TabsTrigger>
            <TabsTrigger value="design">Diseño</TabsTrigger>
          </TabsList>

          <TabsContent value={selectedCategory} className="mt-0">
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
              {filteredItems.map((item, index) => (
                <div
                  key={item.id}
                  className="group relative overflow-hidden rounded-lg hover-lift animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="aspect-[4/5] overflow-hidden bg-muted">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-white/90">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default Portfolio;
