import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, { message: "El nombre es requerido" }).max(100),
  email: z.string().trim().email({ message: "Email inválido" }).max(255),
  message: z.string().trim().min(1, { message: "El mensaje es requerido" }).max(1000),
});

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    newsletter: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Validar datos
      contactSchema.parse({
        name: formData.name,
        email: formData.email,
        message: formData.message,
      });

      // Simular envío (aquí conectarías con tu backend)
      await new Promise((resolve) => setTimeout(resolve, 1000));

      toast({
        title: "¡Mensaje enviado!",
        description: "Gracias por contactar con VERTE. Te responderé pronto.",
      });

      // Resetear formulario
      setFormData({
        name: "",
        email: "",
        message: "",
        newsletter: false,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: "Error de validación",
          description: error.errors[0].message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Error",
          description: "No se pudo enviar el mensaje. Inténtalo de nuevo.",
          variant: "destructive",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contacto" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Trabajemos juntos</h2>
            <p className="text-xl text-muted-foreground">
              ¿Tienes un proyecto en mente? Hablemos y hagamos que tu marca destaque.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 animate-slide-up">
            <div>
              <Input
                type="text"
                placeholder="Tu nombre"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="h-12"
              />
            </div>

            <div>
              <Input
                type="email"
                placeholder="Tu email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="h-12"
              />
            </div>

            <div>
              <Textarea
                placeholder="Cuéntame sobre tu proyecto..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                className="min-h-[150px] resize-none"
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="newsletter"
                checked={formData.newsletter}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, newsletter: checked as boolean })
                }
              />
              <label
                htmlFor="newsletter"
                className="text-sm text-muted-foreground cursor-pointer"
              >
                Quiero recibir novedades y consejos de marketing visual
              </label>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full gradient-bg hover:opacity-90 transition-opacity text-lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                "Enviando..."
              ) : (
                <>
                  <Send className="mr-2" size={20} />
                  Enviar mensaje
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
