import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Maria Silva",
    role: "Cliente Regular",
    content:
      "Uma experiência gastronômica inesquecível. Cada prato é uma obra de arte que surpreende os sentidos. O atendimento é impecável e o ambiente é simplesmente mágico.",
    rating: 5,
  },
  {
    name: "João Santos",
    role: "Crítico Gastronômico",
    content:
      "O Terra & Mar redefine a cozinha mediterrânea em Lisboa. A Chef Helena consegue equilibrar tradição e inovação de forma magistral. Um dos melhores restaurantes da cidade.",
    rating: 5,
  },
  {
    name: "Ana Costa",
    role: "Celebração de Aniversário",
    content:
      "Celebramos nosso aniversário de casamento aqui e foi perfeito. A equipe foi atenciosa, o menu degustação superou todas as expectativas. Voltaremos com certeza!",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            O Que Dizem Nossos Clientes
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Experiências que ficam na memória</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="bg-card border-border">
              <CardContent className="p-8">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground/80 mb-6 leading-relaxed italic">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
