"use client"

import Link from "next/link"
import { Menu, Clock, MapPin, Navigation } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-secondary/20 via-background to-background min-h-[500px] md:min-h-[600px] flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-20 left-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl opacity-50"></div>

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
        {/* Main Title */}
        <div className="space-y-4">
          <p className="text-sm md:text-base font-semibold text-accent">Cita Rasa Autentik</p>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground font-serif">
            Pentol <span className="text-primary">Cak Udin</span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Rasakan kelezatan pentol tradisional yang dibuat dengan bahan-bahan pilihan berkualitas tinggi. Sempurna
            untuk menemani Anda!
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex justify-center">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg transform hover:scale-105"
          >
            <Menu className="w-5 h-5" />
            Lihat Menu
          </Link>
        </div>

        {/* Info Box */}
        <div className="bg-card border border-border rounded-xl p-6 md:p-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Jam Operasional</h3>
              <p className="text-sm text-muted-foreground">
                Senin - Minggu
                <br />
                10:30 - 15:00 WIB
              </p>
            </div>
            <div className="space-y-2">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Lokasi Mudah</h3>
              <p className="text-sm text-muted-foreground">Mudah dijangkau dari berbagai tempat</p>
            </div>
            <div className="space-y-2">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                <Navigation className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Lihat Lokasi Kami</h3>
              <p className="text-sm text-muted-foreground">Mudah dijangkau dari berbagai tempat</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
