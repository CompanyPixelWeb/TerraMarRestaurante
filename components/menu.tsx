import { Card, CardContent } from "@/components/ui/card"

const menuCategories = [
  {
    title: "Entradas",
    items: [
      {
        name: "Carpaccio de Polvo",
        description: "Polvo fresco, azeite de limão siciliano, alcaparras e rúcula selvagem",
        price: "€18",
      },
      {
        name: "Burrata Artesanal",
        description: "Tomates heritage, pesto de manjericão e redução balsâmica",
        price: "€16",
      },
      {
        name: "Tártaro de Atum",
        description: "Atum vermelho, abacate, molho ponzu e chips de arroz",
        price: "€22",
      },
    ],
  },
  {
    title: "Pratos Principais",
    items: [
      {
        name: "Robalo Selvagem",
        description: "Grelhado na brasa, legumes da época e molho de limão preservado",
        price: "€32",
      },
      {
        name: "Risotto de Frutos do Mar",
        description: "Arroz carnaroli, lagosta, vieiras e açafrão",
        price: "€38",
      },
      {
        name: "Cordeiro Mediterrâneo",
        description: "Carré de cordeiro, purê de grão-de-bico e chimichurri de hortelã",
        price: "€36",
      },
    ],
  },
  {
    title: "Sobremesas",
    items: [
      {
        name: "Panna Cotta",
        description: "Creme de baunilha, compota de frutas vermelhas e crumble de amêndoa",
        price: "€12",
      },
      {
        name: "Tarte de Limão",
        description: "Merengue italiano, curd de limão e sorbet de manjericão",
        price: "€14",
      },
    ],
  },
]

export function Menu() {
  return (
    <section id="menu" className="py-24 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Nosso Menu</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Uma seleção de pratos que celebram os sabores do Mediterrâneo
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {menuCategories.map((category) => (
            <Card key={category.title} className="bg-card border-border">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6 border-b border-accent pb-2">
                  {category.title}
                </h3>
                <div className="space-y-6">
                  {category.items.map((item) => (
                    <div key={item.name}>
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-foreground">{item.name}</h4>
                        <span className="text-accent font-semibold">{item.price}</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
