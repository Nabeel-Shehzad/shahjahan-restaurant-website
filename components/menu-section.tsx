import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

const menuItems = [
  {
    id: 1,
    name: "Chicken Matka Biryani",
    description: "Tender chicken pieces layered with fragrant basmati rice, saffron, and traditional spices, slow-cooked in a clay pot.",
    price: "$18.99",
    image: "/images/matka-biryani-1.jpg",
    badge: "Best Seller"
  },
  {
    id: 2,
    name: "Mutton Matka Biryani",
    description: "Succulent mutton pieces with aromatic rice, garnished with fried onions and fresh herbs, cooked to perfection.",
    price: "$24.99",
    image: "/images/matka-biryani-2.jpg",
    badge: "Chef's Special"
  },
  {
    id: 3,
    name: "Vegetable Matka Biryani",
    description: "A delightful mix of seasonal vegetables and paneer with saffron-infused rice, perfect for vegetarians.",
    price: "$15.99",
    image: "/images/matka-biryani-3.jpg",
    badge: null
  }
]

export function MenuSection() {
  return (
    <section id="menu" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary tracking-[0.3em] uppercase text-sm mb-4">
            Our Specialties
          </p>
          <h2 className="text-4xl md:text-5xl font-light text-foreground mb-6 text-balance">
            Matka Biryani Collection
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Each biryani is prepared using century-old recipes, slow-cooked in traditional clay pots to capture the authentic flavors of Pakistan.
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item) => (
            <Card key={item.id} className="group overflow-hidden border-border bg-secondary/50 hover:bg-secondary transition-colors">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {item.badge && (
                  <span className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 text-xs tracking-wider uppercase">
                    {item.badge}
                  </span>
                )}
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-medium text-foreground">{item.name}</h3>
                  <span className="text-primary font-semibold text-lg">{item.price}</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground text-sm">
            All biryanis are served with raita, salad, and traditional accompaniments.
            <br />
            <span className="text-primary">Family sizes and catering options available upon request.</span>
          </p>
        </div>
      </div>
    </section>
  )
}
