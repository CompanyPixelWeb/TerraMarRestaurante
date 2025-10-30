export function Chef() {
  return (
    <section id="chef" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="relative h-[600px] rounded-lg overflow-hidden order-2 md:order-1">
            <img src="/professional-chef-in-elegant-restaurant-kitchen.jpg" alt="Chef Helena Rodrigues" className="w-full h-full object-cover" />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">Chef Helena Rodrigues</h2>
            <div className="space-y-4 text-lg text-foreground/80 leading-relaxed">
              <p>
                Com mais de 15 anos de experiência em cozinhas estreladas da Europa, a Chef Helena Rodrigues traz ao
                Terra & Mar uma visão única que combina técnica refinada com paixão pelos ingredientes locais.
              </p>
              <p>
                Formada no prestigiado Le Cordon Bleu em Paris, Helena trabalhou ao lado de mestres da gastronomia em
                restaurantes com estrelas Michelin em Barcelona, Roma e Lisboa. Sua filosofia é clara: respeitar o
                produto, honrar a tradição e surpreender com criatividade.
              </p>
              <p>
                "Cada prato é uma conversa entre o passado e o futuro, entre a terra e o mar, entre a técnica e a
                emoção."
              </p>
              <p className="text-accent font-semibold italic">— Chef Helena Rodrigues</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
