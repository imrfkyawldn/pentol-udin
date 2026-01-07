import { ChefHat, Leaf, HandshakeIcon, DollarSign } from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: ChefHat,
      title: "Resep Tradisional",
      description: "Dibuat dengan resep turun-temurun yang telah terbukti lezat dan disukai banyak orang.",
    },
    {
      icon: Leaf,
      title: "Bahan Berkualitas",
      description: "Menggunakan bahan-bahan pilihan terbaik tanpa pengawet berbahaya untuk kesehatan Anda.",
    },
    {
      icon: HandshakeIcon,
      title: "Pelayanan Ramah",
      description: "Tim kami siap melayani Anda dengan ramah dan profesional untuk pengalaman terbaik.",
    },
    {
      icon: DollarSign,
      title: "Harga Terjangkau",
      description: "Nikmati kelezatan pentol dan bakso dengan harga yang sangat terjangkau untuk semua kalangan.",
    },
  ]

  return (
    <section className="py-16 md:py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground font-serif">Kenapa Memilih Kami?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Berbagai keunggulan yang membuat Pentol Cak Udin menjadi pilihan terbaik Anda
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:translate-y-[-4px] group animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:animate-bounce-soft">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
