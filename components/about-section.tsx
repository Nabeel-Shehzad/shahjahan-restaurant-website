import Image from "next/image"

const features = [
  {
    number: "01",
    title: "Traditional Clay Pots",
    description: "Our biryanis are slow-cooked in authentic matkas (clay pots) that infuse the rice with earthy flavors."
  },
  {
    number: "02",
    title: "Premium Ingredients",
    description: "We source the finest basmati rice, saffron, and spices directly from Pakistan and India."
  },
  {
    number: "03",
    title: "Secret Family Recipe",
    description: "Recipes passed down through four generations, preserving the authentic taste of Mughal cuisine."
  }
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="aspect-[4/5] relative overflow-hidden">
              <Image
                src="/images/restaurant-interior.jpg"
                alt="Shahjahan Restaurant Interior"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border border-primary/30 -z-10" />
          </div>

          {/* Content Side */}
          <div>
            <p className="text-primary tracking-[0.3em] uppercase text-sm mb-4">
              Our Story
            </p>
            <h2 className="text-4xl md:text-5xl font-light text-foreground mb-6 text-balance">
              A Legacy of Flavor Since 1985
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Shahjahan Restaurant was founded with a simple mission: to bring the authentic taste of Pakistani Matka Biryani to food lovers everywhere. Named after the legendary Mughal emperor known for his exquisite taste, we honor that legacy through every dish we serve.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-12">
              Our master chefs have perfected the art of dum cooking, where biryani is slow-cooked over charcoal in sealed clay pots, allowing the flavors to develop into something truly extraordinary.
            </p>

            {/* Features */}
            <div className="space-y-8">
              {features.map((feature) => (
                <div key={feature.number} className="flex gap-6">
                  <span className="text-4xl font-light text-primary/50">{feature.number}</span>
                  <div>
                    <h3 className="text-lg font-medium text-foreground mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
