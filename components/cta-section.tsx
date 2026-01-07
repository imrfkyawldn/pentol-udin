import Link from "next/link"

export default function CTASection() {
  return (
    <section className="py-16 md:py-24 px-4 bg-gradient-to-r from-primary to-accent text-primary-foreground">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold font-serif">Siap Merasakan Kelezatannya?</h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Hubungi kami sekarang untuk memesan pentol dan bakso favorit Anda atau kunjungi langsung toko kami!
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="https://wa.me/+6285235598750"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-primary hover:bg-opacity-90 px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg transform hover:scale-105"
          >
            <span>💬</span>
            Pesan via WhatsApp
          </a>
          <Link
            href="/lokasi"
            className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white/10 px-8 py-3 rounded-lg font-semibold transition-all duration-300"
          >
            <span>📍</span>
            Lihat Lokasi Kami
          </Link>
        </div>
      </div>
    </section>
  )
}
