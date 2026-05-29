import Header from "@/components/Header"
import Hero from "@/components/Hero"
import Strategy from "@/components/Strategy"
import Process from "@/components/Process"
import Reviews from "@/components/Reviews"
import CTA from "@/components/CTA"
import Footer from "@/components/Footer"
import KakaoFloating from "@/components/KakaoFloating"

export default function Home() {
  return (
    <main className="bg-black text-white overflow-hidden">

      <Header />

      <Hero />

      <Strategy />

      <Process />

      <Reviews />

      <CTA />

      <Footer />

      <KakaoFloating />

    </main>
  )
}