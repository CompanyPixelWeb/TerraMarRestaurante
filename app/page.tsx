import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Menu } from "@/components/menu"
import { Chef } from "@/components/chef"
import { Events } from "@/components/events"
import { Gallery } from "@/components/gallery"
import { Testimonials } from "@/components/testimonials"
import { Reservation } from "@/components/reservation"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Menu />
      <Chef />
      <Events />
      <Gallery />
      <Testimonials />
      <Reservation />
      <Contact />
      <Footer />
    </main>
  )
}
