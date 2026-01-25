import { User, Target, TrendingUp, MessageSquare } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    icon: User,
    title: "Marca Profissional",
    description: "Perfil claro, estratégico e otimizado para buscas",
  },
  {
    icon: Target,
    title: "Encontrar Pessoas Certas",
    description: "Conexões qualificadas com decisores e recrutadores",
  },
  {
    icon: TrendingUp,
    title: "Interagir com Insights",
    description: "Engajamento que aumenta alcance e autoridade",
  },
  {
    icon: MessageSquare,
    title: "Criar Relacionamentos",
    description: "Abordagens que geram respostas e oportunidades",
  },
];

const Services = () => {
  return (
    <section id="servicos" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mx-auto mb-16">
          <p className="text-secondary font-semibold mb-2 uppercase tracking-wide">Os 4 Pilares</p>
          <p className="text-xl md:text-2xl text-foreground mb-2">
            O LinkedIn avalia perfis diariamente com base em 4 pilares.
          </p>
          <p className="text-xl md:text-2xl text-foreground mb-2">
            Quem domina esses critérios ganha mais visibilidade.
          </p>
          <p className="text-xl md:text-2xl font-semibold text-gradient">
            Entregamos personalização que gera entrevistas.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-secondary/20 bg-secondary/5"
            >
              <CardHeader>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 bg-secondary/20">
                  <service.icon className="w-7 h-7 text-secondary" />
                </div>
                <CardTitle className="text-lg font-bold group-hover:text-secondary transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground text-base">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
