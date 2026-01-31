import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-biryani.jpg"
          alt="Delicious Matka Biryani"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-background/80" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-6 pt-20">
        <div className="max-w-3xl">
          <p className="text-primary tracking-[0.3em] uppercase text-sm mb-4">
            Authentic Pakistani Cuisine
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light leading-tight text-foreground mb-6 text-balance">
            Shahjahan
            <br />
            <span className="text-primary font-medium">Restaurant</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed">
            Experience the royal taste of authentic Matka Biryani, slow-cooked in traditional clay pots with aromatic spices passed down through generations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild className="text-lg px-8">
              <Link href="#menu">Explore Menu</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8 bg-transparent">
              <Link href="#contact">Reserve Table</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-border relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-4 bg-primary animate-pulse" />
        </div>
      </div>
    </section>
  )
}
