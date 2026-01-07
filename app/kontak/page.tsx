"use client"

import type React from "react"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { useState } from "react"
import { MessageCircle, MapPin, Clock } from "lucide-react"

export default function KontakPage() {
  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    pesan: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault()
    const message = `Halo Cak Udin!\n\nNama: ${formData.nama}\nEmail: ${formData.email}\n\nPesan:\n${formData.pesan}`
    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/+6285235598750?text=${encodedMessage}`, "_blank")
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-secondary/20 to-background py-12 md:py-20 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground font-serif animate-fade-in">
              Hubungi <span className="text-primary">Kami</span>
            </h1>
            <p className="text-lg text-muted-foreground">Kami siap menjawab pertanyaan Anda</p>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-8 md:py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div className="animate-slide-in-left">
                <div className="bg-card border border-border rounded-xl p-8 shadow-sm space-y-6">
                  <div className="text-center">
                    <h2 className="text-2xl font-bold text-foreground font-serif">Informasi Kontak</h2>
                  </div>

                  {/* WhatsApp */}
                  <a
                    href="https://wa.me/+6285235598750"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group hover:opacity-80 transition-opacity duration-300"
                  >
                    <div className="flex-shrink-0 text-primary mt-1">
                      <MessageCircle size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">WhatsApp</h3>
                      <p className="text-sm text-muted-foreground">+62 812-3456-7890</p>
                      <p className="text-xs text-primary mt-2">✓ Respons cepat</p>
                    </div>
                  </a>

                  {/* Divider */}
                  <div className="border-t border-border"></div>

                  {/* Lokasi */}
                  <div className="flex items-start gap-4 group">
                    <div className="flex-shrink-0 text-primary mt-1">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Lokasi</h3>
                      <p className="text-sm text-muted-foreground">
                        Jl. Trunojoyo No. 59,
                        <br />
                        Bangkalan, Jawa Timur 69116
                      </p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-border"></div>

                  {/* Jam Operasional */}
                  <div className="flex items-start gap-4 group">
                    <div className="flex-shrink-0 text-primary mt-1">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Jam Operasional</h3>
                      <p className="text-sm text-muted-foreground">
                        Senin - Minggu
                        <br />
                        10:30 - 15:00 WIB
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="animate-slide-in-right">
                <div className="bg-card border border-border rounded-xl p-8 shadow-sm">
                  <h2 className="text-2xl font-bold text-foreground mb-6 font-serif text-center">Kirim Pesan</h2>
                  <form onSubmit={handleSubmitWhatsApp} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Nama Lengkap</label>
                      <input
                        type="text"
                        name="nama"
                        value={formData.nama}
                        onChange={handleChange}
                        required
                        placeholder="Masukkan nama Anda"
                        className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="Masukkan email Anda"
                        className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Pesan</label>
                      <textarea
                        name="pesan"
                        value={formData.pesan}
                        onChange={handleChange}
                        required
                        placeholder="Tulis pesan Anda di sini..."
                        rows={4}
                        className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg transform hover:scale-105"
                    >
                      Kirim via WhatsApp
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
