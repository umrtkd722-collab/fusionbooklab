import { HeroSection } from "../app/components/Hero"
import { Footer } from "../app/components/footer"
import { BookShowcaseSection } from "./components/BookShowcase"
import { CTASection } from "./components/CTA"
import ComprehensiveSolutionsSection from "./components/EveryThing"
import { FAQSection } from "./components/FAQ"

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ComprehensiveSolutionsSection/>
      <BookShowcaseSection/>
      <FAQSection/>
      <CTASection/>
      <Footer />
    </main>
  )
}