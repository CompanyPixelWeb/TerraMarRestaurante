import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export function Hero() {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            "url(/placeholder.svg?height=1080&width=1920&query=elegant+mediterranean+restaurant+interior+with+warm+lighting)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-primary/60" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground mb-6 tracking-tight">
          <span className="block text-balance">Onde a Tradição</span>
          <span className="block text-balance">Encontra a Inovação</span>
        </h1>
        <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Cozinha mediterrânea contemporânea no coração de Lisboa
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8">
            Reservar Mesa
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-primary-foreground border-primary-foreground hover:bg-primary-foreground/10 text-lg px-8 bg-transparent"
          >
            Ver Menu
          </Button>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-primary-foreground animate-bounce"
        aria-label="Scroll to content"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  )
}
