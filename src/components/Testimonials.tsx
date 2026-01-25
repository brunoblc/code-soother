import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

// Importe suas imagens aqui da pasta src/assets/testimonials/
// Exemplo:
// import depoimento1 from "@/assets/testimonials/depoimento1.png";
// import depoimento2 from "@/assets/testimonials/depoimento2.png";

// Por enquanto, usando placeholders - substitua pelos imports reais
const testimonialImages: string[] = [
  // depoimento1,
  // depoimento2,
  // Adicione mais imports aqui
];

const Testimonials = () => {
  const [hasImages, setHasImages] = useState(false);

  useEffect(() => {
    setHasImages(testimonialImages.length > 0);
  }, []);

  if (!hasImages) {
    return (
      <section id="depoimentos" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-secondary font-semibold mb-2 uppercase tracking-wide">Depoimentos</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              O que nossos clientes{" "}
              <span className="text-gradient">dizem</span>
            </h2>
            <p className="text-muted-foreground">
              Resultados reais de profissionais que transformaram suas carreiras.
            </p>
          </div>

          <div className="bg-card border border-dashed border-border rounded-2xl p-12 text-center max-w-2xl mx-auto">
            <p className="text-muted-foreground mb-4">
              📱 Adicione os prints de depoimentos do WhatsApp na pasta:
            </p>
            <code className="bg-muted px-4 py-2 rounded-lg text-sm font-mono">
              src/assets/testimonials/
            </code>
            <p className="text-sm text-muted-foreground mt-4">
              Depois, importe as imagens no arquivo Testimonials.tsx
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="depoimentos" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-secondary font-semibold mb-2 uppercase tracking-wide">Depoimentos</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            O que nossos clientes{" "}
            <span className="text-gradient">dizem</span>
          </h2>
          <p className="text-muted-foreground">
            Resultados reais de profissionais que transformaram suas carreiras.
          </p>
        </div>

        <div className="max-w-4xl mx-auto px-12">
          <Carousel
            opts={{
              align: "center",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {testimonialImages.map((image, index) => (
                <CarouselItem key={index} className="pl-4 basis-full md:basis-1/2 lg:basis-1/3">
                  <div className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border">
                    <img
                      src={image}
                      alt={`Depoimento ${index + 1}`}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-0" />
            <CarouselNext className="right-0" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
