import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import FeatureGrid from "@/components/feature-grid"
import AutofillSection from "@/components/autofill-section"
import AiFeatures from "@/components/ai-features"
import DemoSection from "@/components/demo-section"
import ExperienceSection from "@/components/experience-section"
import TestimonialsSection from "@/components/testimonials-section"
import PricingSection from "@/components/pricing-section"
import BiometricsSection from "@/components/biometrics-section"
import FaqSection from "@/components/faq-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F6F8FC] text-[#103A34]">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <Navbar />
        <HeroSection />
        <FeatureGrid />
        <AutofillSection />
        <AiFeatures />
        <DemoSection />
        <ExperienceSection />
        <TestimonialsSection />
        <PricingSection />
        <BiometricsSection />
        <FaqSection />
        <Footer />
      </div>
    </main>
  )
}

