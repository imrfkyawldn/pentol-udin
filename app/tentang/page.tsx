import Header from "@/components/header"
import Footer from "@/components/footer"
import { UtensilsCrossed, Smile, Leaf } from "lucide-react"

export default function TentangPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-secondary/20 to-background py-8 md:py-12 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground font-serif animate-fade-in">
              Tentang <span className="text-primary">Pentol Cak Udin</span>
            </h1>
            <p className="text-lg text-muted-foreground">Mengenal lebih jauh tentang bisnis kami</p>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-12 md:py-16 px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Story */}
            <div className="bg-card border border-border rounded-xl p-8 md:p-10 animate-slide-in-left">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 font-serif text-center">
                Cerita Kami
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4 text-center">
                Pentol Cak Udin merupakan usaha kuliner yang berdiri sejak tahun 2000 dan menyajikan pentol dengan cita
                rasa khas yang digemari banyak pelanggan. Kami menyediakan berbagai pilihan pentol, mulai dari pentol
                original, pentol puyuh, pentol daging, hingga pentol tahu, semuanya diolah dari bahan berkualitas dan
                dibuat secara higienis setiap hari
              </p>
              <p className="text-muted-foreground leading-relaxed text-center">
                Dengan pengalaman lebih dari 20 tahun, kami terus menjaga kualitas rasa dan pelayanan. Cocok untuk
                camilan harian maupun pesanan acara. Kunjungi kami dan nikmati pentol segar dengan rasa yang selalu
                konsisten!
              </p>
            </div>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-all duration-300 animate-slide-in-left">
                <h3 className="text-2xl font-bold text-primary mb-4 font-serif text-center">Misi Kami</h3>
                <p className="text-muted-foreground leading-relaxed text-center">
                  Menjadi usaha kuliner pentol terpercaya yang dikenal luas karena cita rasa khas, kualitas produk yang
                  konsisten, serta pelayanan terbaik bagi seluruh pelanggan.
                </p>
              </div>
              <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-all duration-300 animate-slide-in-right">
                <h3 className="text-2xl font-bold text-primary mb-4 font-serif text-center">Visi Kami</h3>
                <p className="text-muted-foreground leading-relaxed text-center">
                  Menyajikan pentol berkualitas dengan cita rasa khas melalui proses yang higienis serta pelayanan yang
                  ramah demi kepuasan pelanggan.
                </p>
              </div>
            </div>

            {/* Values */}
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-border rounded-xl p-8 md:p-10">
              <h3 className="text-2xl font-bold text-foreground mb-6 font-serif text-center">Nilai-Nilai Kami</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { icon: UtensilsCrossed, title: "Kualitas", desc: "Bahan terbaik untuk hasil terbaik" },
                  { icon: Smile, title: "Kepuasan", desc: "Pelanggan adalah prioritas utama" },
                  { icon: Leaf, title: "Kesehatan", desc: "Proses higienis dan aman untuk Anda" },
                ].map((value, index) => (
                  <div key={index} className="text-center">
                    <value.icon className="w-10 h-10 mx-auto mb-2 text-primary" />
                    <h4 className="font-semibold text-foreground mb-1">{value.title}</h4>
                    <p className="text-sm text-muted-foreground">{value.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
