export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">Nossa História</h2>
            <div className="space-y-4 text-lg text-foreground/80 leading-relaxed">
              <p>
                O Terra & Mar nasceu do sonho de unir o melhor da tradição mediterrânea com técnicas contemporâneas de
                alta gastronomia. Localizado no coração de Lisboa, nosso restaurante é um tributo aos sabores autênticos
                do mar e da terra.
              </p>
              <p>
                Cada prato conta uma história, cada ingrediente é cuidadosamente selecionado de produtores locais que
                compartilham nossa paixão pela excelência. Acreditamos que a verdadeira inovação está em respeitar as
                raízes enquanto exploramos novos horizontes.
              </p>
              <p>
                Nossa filosofia é simples: ingredientes frescos, técnicas impecáveis e uma experiência que transcende o
                paladar.
              </p>
            </div>
          </div>
          <div className="relative h-[500px] rounded-lg overflow-hidden">
            <img
              src="/elegant-restaurant-interior-with-mediterranean-dec.jpg"
              alt="Interior do Terra & Mar"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
