"use client"

import Link from "next/link"
import { Phone, MapPin, Clock, MessageCircle } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-center md:text-left">
          
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="font-bold text-lg mb-2">Pentol Cak Udin</h3>
            <p className="text-sm opacity-90">
              Pentol berkualitas tinggi dengan cita rasa autentik.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-base">Navigasi</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:underline opacity-90 hover:opacity-100">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/tentang" className="hover:underline opacity-90 hover:opacity-100">
                  Tentang
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:underline opacity-90 hover:opacity-100">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/lokasi" className="hover:underline opacity-90 hover:opacity-100">
                  Lokasi
                </Link>
              </li>
            </ul>
          </div>

          {/* Jam Operasional */}
          <div>
            <h4 className="font-semibold mb-4 text-base flex items-center justify-center md:justify-start gap-2">
              <Clock className="w-5 h-5" />
              Jam Operasional
            </h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li>Senin - Minggu</li>
              <li className="font-semibold">10:30 - 15:00 WIB</li>
              <li className="text-xs mt-2">Buka setiap hari</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-base flex items-center justify-center md:justify-start gap-2">
              <Phone className="w-5 h-5" />
              Hubungi Kami
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://wa.me/+6285235598750"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline opacity-90 hover:opacity-100 flex items-center justify-center md:justify-start gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  +62 852 3559 8750
                </a>
              </li>
              <li className="opacity-90 flex items-center justify-center md:justify-start gap-2">
                <MapPin className="w-4 h-4" />
                Jl. Trunojoyo No.59, Banyu Ajuh
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 pt-6">
          <p className="text-center text-sm opacity-75">
            © 2025 Pentol Cak Udin. Semua hak dilindungi.
          </p>
        </div>
      </div>
    </footer>
  )
}
