import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Users, Wine } from "lucide-react"

const events = [
  {
    icon: Calendar,
    title: "Jantares Temáticos",
    description:
      "Toda última sexta-feira do mês, exploramos uma região diferente do Mediterrâneo com menu especial degustação.",
  },
  {
    icon: Wine,
    title: "Harmonização de Vinhos",
    description:
      "Sessões exclusivas com sommeliers convidados para descobrir os melhores vinhos portugueses e internacionais.",
  },
  {
    icon: Users,
    title: "Eventos Privados",
    description:
      "Espaço exclusivo para celebrações especiais, reuniões corporativas e eventos personalizados para até 40 pessoas.",
  },
]

export function Events() {
  return (
    <section id="events" className="py-24 md:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Experiências & Eventos</h2>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Momentos únicos que vão além da gastronomia
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          {events.map((event) => (
            <Card key={event.title} className="bg-primary-foreground/10 border-primary-foreground/20 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <event.icon className="w-12 h-12 mx-auto mb-4 text-accent" />
                <h3 className="text-xl font-bold mb-3 text-primary-foreground">{event.title}</h3>
                <p className="text-primary-foreground/80 leading-relaxed">{event.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            variant="outline"
            className="text-primary-foreground border-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
          >
            Saiba Mais Sobre Eventos
          </Button>
        </div>
      </div>
    </section>
  )
}
