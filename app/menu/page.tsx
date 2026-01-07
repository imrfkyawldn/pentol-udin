"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { MessageCircle } from "lucide-react"

export default function MenuPage() {
  const pentolItems = [
    {
      name: "Pentol Biasa",
      price: "Rp 500/biji",
      desc: "Pentol daging sapi berkualitas",
      image: "/biasa.jpeg",
    },
    {
      name: "Pentol Puyuh",
      price: "Rp 500/biji",
      desc: "Pentol dengan telur puyuh premium",
      image: "/puyuh.jpeg",
    },
    {
      name: "Pentol Tahu",
      price: "Rp 500/biji",
      desc: "Pentol dengan isian tahu lezat",
      image: "/tahu.jpeg",
    },
    {
      name: "Pentol Besar Isi Daging",
      price: "Rp 2000/biji",
      desc: "Pentol besar dengan isian daging premium",
      image: "/besar.jpeg",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-secondary/20 to-background py-8 md:py-12 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground font-serif animate-fade-in">
              Menu <span className="text-primary">Kami</span>
            </h1>
            <p className="text-lg text-muted-foreground">Pilihan pentol lezat untuk Anda</p>
          </div>
        </section>

        {/* Menu Section */}
        <section className="py-16 md:py-24 px-4">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="bg-card border border-border rounded-2xl p-8 animate-fade-in hover:shadow-lg transition-all duration-300">
              <h2 className="text-3xl font-bold text-primary font-serif mb-8 text-center">Pentol</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                {pentolItems.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="bg-background border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:translate-y-[-4px] group"
                  >
                    <div className="w-full h-40 bg-gradient-to-br from-primary/10 to-accent/10 overflow-hidden">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6 text-center">
                      <h3 className="font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3">{item.desc}</p>
                      <p className="text-lg font-bold text-primary">{item.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Note */}
            <div className="bg-accent/10 border border-accent/30 rounded-xl p-6 md:p-8 text-center">
              <p className="text-muted-foreground mb-4">
                Menu dapat berubah sewaktu-waktu. Untuk mengetahui menu terbaru dan promo spesial, silakan hubungi kami
                via WhatsApp.
              </p>
              <a
                href="https://wa.me/+6285235598750"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg"
              >
                <MessageCircle className="w-5 h-5" />
                Hubungi Kami
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
