import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MessageCircle, Send, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import logo from "@/assets/logo-evolua.png";

const WHATSAPP_LINK = "https://wa.me/5511917208762";
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycby2EmQRrlicGuGArP4G1VDoMLfFuriKCAhRpPNug4RqGVrAosp60heumC5KiFV20frF/exec";

const Contato = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    celular: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.nome.trim() || !formData.email.trim()) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha seu nome e e-mail.",
        variant: "destructive",
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      toast({
        title: "E-mail inválido",
        description: "Por favor, insira um e-mail válido.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: formData.nome.trim(),
          email: formData.email.trim(),
          celular: formData.celular.trim(),
        }),
      });

      setIsSubmitted(true);
      toast({
        title: "Enviado com sucesso! ✅",
        description: "Entraremos em contato em breve.",
      });
    } catch {
      toast({
        title: "Erro ao enviar",
        description: "Tente novamente mais tarde.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <Card className="w-full max-w-md text-center border-border">
          <CardContent className="pt-10 pb-10 space-y-6">
            <CheckCircle className="mx-auto h-16 w-16 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Obrigado, {formData.nome}!</h2>
            <p className="text-muted-foreground">
              Recebemos seus dados e entraremos em contato em breve.
            </p>
            <Button className="gradient-primary text-white font-semibold hover:opacity-90" asChild>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" />
                Falar pelo WhatsApp
              </a>
            </Button>
            <div className="pt-4">
              <a href="/" className="text-primary hover:underline text-sm">
                ← Voltar ao site
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-8">
        {/* Logo */}
        <div className="text-center">
          <a href="/">
            <img src={logo} alt="Evolua.VC" className="h-12 mx-auto mb-4" />
          </a>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            Vamos <span className="text-gradient">conversar?</span>
          </h1>
          <p className="text-muted-foreground mt-2">
            Preencha o formulário e entraremos em contato com você.
          </p>
        </div>

        {/* Formulário */}
        <Card className="border-border shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg">Seus dados</CardTitle>
            <CardDescription>Campos com * são obrigatórios</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="nome">Nome *</Label>
                <Input
                  id="nome"
                  name="nome"
                  placeholder="Seu nome completo"
                  value={formData.nome}
                  onChange={handleChange}
                  maxLength={100}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">E-mail *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  maxLength={255}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="celular">Celular (opcional)</Label>
                <Input
                  id="celular"
                  name="celular"
                  type="tel"
                  placeholder="(11) 91234-5678"
                  value={formData.celular}
                  onChange={handleChange}
                  maxLength={20}
                />
              </div>

              <Button
                type="submit"
                className="w-full gradient-primary text-white font-semibold hover:opacity-90 transition-opacity"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  "Enviando..."
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Enviar
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Link WhatsApp */}
        <p className="text-center text-sm text-muted-foreground">
          Prefere falar diretamente?{" "}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline font-medium"
          >
            Chame no WhatsApp
          </a>
        </p>
      </div>
    </div>
  );
};

export default Contato;
