import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Visite-nos</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Estamos no coração de Lisboa, esperando por você
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-8">
            <div className="flex gap-4">
              <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-2">Endereço</h3>
                <p className="text-foreground/80 leading-relaxed">
                  Rua do Alecrim, 47
                  <br />
                  1200-014 Lisboa
                  <br />
                  Portugal
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Phone className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-2">Telefone</h3>
                <p className="text-foreground/80">+351 21 123 4567</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Mail className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-2">Email</h3>
                <p className="text-foreground/80">reservas@terraemar.pt</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Clock className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-2">Horário de Funcionamento</h3>
                <div className="text-foreground/80 space-y-1">
                  <p>Terça a Sábado: 12:30 - 15:00 | 19:00 - 23:00</p>
                  <p>Domingo: 12:30 - 16:00</p>
                  <p>Segunda-feira: Fechado</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative h-[400px] rounded-lg overflow-hidden">
            <img
              src="/lisbon-street-map-restaurant-location.jpg"
              alt="Localização do Terra & Mar"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
