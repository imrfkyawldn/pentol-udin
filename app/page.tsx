import Header from "@/components/header"
import Footer from "@/components/footer"
import Hero from "@/components/hero"
import Features from "@/components/features"
import CTASection from "@/components/cta-section"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Features />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
