"use client"

import { useState } from "react"

const images = [
  { src: "/gourmet-mediterranean-seafood-dish.jpg", alt: "Prato de frutos do mar" },
  { src: "/elegant-restaurant-dining-room.jpg", alt: "Sala de jantar" },
  { src: "/chef-plating-gourmet-dish.jpg", alt: "Chef preparando prato" },
  { src: "/wine-glasses-restaurant-table.jpg", alt: "Taças de vinho" },
  { src: "/grilled-fish-mediterranean-style.jpg", alt: "Peixe grelhado" },
  { src: "/restaurant-bar-with-bottles.jpg", alt: "Bar do restaurante" },
]

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  return (
    <section id="gallery" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Galeria</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Uma prévia da experiência que te aguarda</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative h-64 rounded-lg overflow-hidden cursor-pointer group"
              onClick={() => setSelectedImage(index)}
            >
              <img
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
            </div>
          ))}
        </div>

        {selectedImage !== null && (
          <div
            className="fixed inset-0 z-50 bg-primary/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl w-full">
              <img
                src={images[selectedImage].src || "/placeholder.svg"}
                alt={images[selectedImage].alt}
                className="w-full h-auto rounded-lg"
              />
              <button
                className="absolute top-4 right-4 text-primary-foreground text-4xl font-light hover:text-accent"
                onClick={() => setSelectedImage(null)}
              >
                ×
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
