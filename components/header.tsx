"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Menu, X, Home, Info, UtensilsCrossed, MapPin, Mail, MessageCircle } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const navLinks = [
    { href: "/", label: "Beranda", icon: Home },
    { href: "/tentang", label: "Tentang", icon: Info },
    { href: "/menu", label: "Menu", icon: UtensilsCrossed },
    { href: "/lokasi", label: "Lokasi", icon: MapPin },
    { href: "/kontak", label: "Kontak", icon: Mail },
  ]

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/"
    }
    return pathname.startsWith(href)
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-border shadow-sm">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg">
            <UtensilsCrossed size={20} />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg font-bold text-primary">Pentol Cak Udin</h1>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-1">
          {navLinks.map((link) => {
            const active = isActive(link.href)
            const IconComponent = link.icon

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 flex items-center gap-2 group relative ${
                  active ? "text-primary bg-primary/10" : "text-foreground hover:text-primary hover:bg-secondary/20"
                }`}
              >
                <IconComponent
                  size={18}
                  className={`transition-transform duration-300 ${active ? "scale-110" : "group-hover:scale-110"}`}
                />
                <span>{link.label}</span>

                {/* Animated underline untuk active state */}
                {active && (
                  <span className="absolute bottom-0 left-4 right-4 h-1 bg-primary rounded-t-full animate-fade-in"></span>
                )}
              </Link>
            )
          })}
        </div>

        {/* CTA Button */}
        <a
          href="https://wa.me/6281234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
        >
          <MessageCircle size={18} />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-secondary/20 rounded-lg transition-colors"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-card animate-fade-in">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => {
              const active = isActive(link.href)
              const IconComponent = link.icon

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                    active
                      ? "text-primary bg-primary/10 font-semibold"
                      : "text-foreground hover:text-primary hover:bg-secondary/20"
                  }`}
                >
                  <IconComponent
                    size={20}
                    className={`transition-transform duration-300 ${active ? "scale-110" : ""}`}
                  />
                  <span>{link.label}</span>
                  {active && <span className="ml-auto w-2 h-2 bg-primary rounded-full animate-bounce-soft"></span>}
                </Link>
              )
            })}
            <a
              href="https://wa.me/+6285235598750"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium mt-4 transition-all duration-300 hover:scale-105"
            >
              <MessageCircle size={18} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
