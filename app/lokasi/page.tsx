"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { MapPin, Phone, Clock, Smartphone } from "lucide-react"

export default function LokasiPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-secondary/20 to-background py-12 md:py-20 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground font-serif animate-fade-in">
              Lokasi <span className="text-primary">Kami</span>
            </h1>
            <p className="text-lg text-muted-foreground">Kunjungi kami di lokasi yang strategis</p>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-8 md:py-12 px-4">
          <div className="max-w-4xl mx-auto">
            {/* Location Card */}
            <div className="bg-card border border-border rounded-xl overflow-hidden shadow-lg animate-fade-in">
              <div className="w-full h-96 bg-gradient-to-br from-primary/20 to-accent/20">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.875524826309!2d106.6870877!3d-6.2293!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f2b8e8e8e8e9%3A0x1234567890abcdef!2sPentol%20Cak%20Udin!5e0!3m2!1sid!2sid!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                ></iframe>
              </div>

              <div className="p-8 md:p-10 space-y-6">
                {/* Address */}
                <div className="space-y-2 text-center">
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <MapPin className="w-6 h-6 text-primary" />
                    <h3 className="text-xl font-bold text-foreground">Alamat Lengkap</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Jl. Trunojoyo No. 59,
                    <br />
                    Banyu Ajuh, Kec Kamal,
                    <br />
                    Bangkalan, Jawa Timur 69116
                    <br />
                  </p>
                  <p className="text-sm text-muted-foreground mt-4">
                    <strong>Tip:</strong> Lokasi kami mudah dijangkau dari berbagai tempat dan memiliki tempat parkir
                    yang luas.
                  </p>
                </div>

                {/* Contact */}
                <div className="border-t border-border pt-6 space-y-4 text-center">
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <Smartphone className="w-6 h-6 text-primary" />
                    <h3 className="text-xl font-bold text-foreground">Hubungi Kami</h3>
                  </div>
                  <div className="space-y-3">
                    <a
                      href="https://wa.me/6281234567890"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors group"
                    >
                      <Phone className="w-6 h-6 text-green-600 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-foreground">WhatsApp</p>
                        <p className="text-sm text-muted-foreground">+62 852-3559-8750</p>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="border-t border-border pt-6 text-center">
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <Clock className="w-6 h-6 text-primary" />
                    <h3 className="text-xl font-bold text-foreground">Jam Operasional</h3>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-center items-center gap-4">
                      <span className="text-muted-foreground">Senin - Minggu</span>
                      <span className="font-semibold text-primary">10:30 - 15:00 WIB</span>
                    </div>
                    <div className="text-sm text-muted-foreground mt-3">Buka setiap hari, tidak ada libur</div>
                  </div>
                </div>

                {/* Direction Button */}
                <div className="border-t border-border pt-6">
                  <a
                    href="https://maps.app.goo.gl/3nVB9QuVUVPqAerv6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 rounded-lg font-semibold text-center transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-2"
                  >
                    <MapPin className="w-5 h-5" />
                    Buka di Google Maps
                  </a>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
              <div className="bg-card border border-border rounded-xl p-6 animate-slide-in-left text-center">
                <h4 className="font-bold text-foreground mb-3 flex items-center justify-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  Transportasi
                </h4>
                <p className="text-sm text-muted-foreground">
                  Lokasi kami mudah dijangkau dengan kendaraan pribadi maupun kendaraan umum. Tersedia tempat parkir
                  yang cukup luas.
                </p>
              </div>
              <div className="bg-card border border-border rounded-xl p-6 animate-slide-in-right text-center">
                <h4 className="font-bold text-foreground mb-3 flex items-center justify-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  Fasilitas
                </h4>
                <p className="text-sm text-muted-foreground">
                  Tempat yang nyaman dan bersih, dilengkapi dengan meja dan kursi untuk makan di tempat dengan suasana
                  yang menyenangkan.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
