import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AuthorizedDealerSection } from "@/components/AuthorizedDealerSection";
import { AboutSection } from "@/components/AboutSection";
import { FilterableShowcase } from "@/components/steel-doors/FilterableShowcase";
import { ProductBenefitsSection } from "@/components/ProductBenefitsSection";
import { ProductGallerySection } from "@/components/ProductGallerySection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FaqAccordion } from "@/components/steel-doors/FaqAccordion";
import { ContactMapSection } from "@/components/ContactMapSection";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#120d0e] overflow-x-hidden">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AuthorizedDealerSection />
        <AboutSection />
        <FilterableShowcase />
        <ProductBenefitsSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <FaqAccordion />
        <ProductGallerySection />
        <ContactMapSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
