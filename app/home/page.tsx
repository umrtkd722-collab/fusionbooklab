import { BookShowcaseSection } from "../components/BookShowcase"
import { CTASection } from "../components/CTA"
import ComprehensiveSolutionsSection from "../components/EveryThing"
import { FAQSection } from "../components/FAQ"
import { HeroSection } from "../components/Hero"
import { Footer } from "../components/footer"
import { AuthorStoriesSection } from "../components/AuthorStories"
import { CTALastSection } from "../components/CTALAST"
import { PublicationPathSection } from "../components/PublicationPath"
import { BookShowcase2Section } from "../components/BookShowcase2"
import { PricingSection } from "../components/Pricing"
import { TurnIdeasSection } from "../components/TurnIdeas"

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ComprehensiveSolutionsSection/>
      <CTASection/>
      <TurnIdeasSection/>
      <BookShowcase2Section/>
      <BookShowcaseSection/>
      <PublicationPathSection/>
      <PricingSection/>
      <FAQSection/>
      <AuthorStoriesSection/>
      <CTALastSection/>
      <Footer />
    </main>
  )
}