import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import Hero from "@/components/sections/Hero";
import BrandIntro from "@/components/sections/BrandIntro";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import FarmStory from "@/components/sections/FarmStory";
import Sustainability from "@/components/sections/Sustainability";
import QualityStandards from "@/components/sections/QualityStandards";
import DubaiCTA from "@/components/sections/DubaiCTA";
import ContactCTA from "@/components/sections/ContactCTA";

export default function HomePage() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <BrandIntro />
        <FeaturedProducts />
        <FarmStory />
        <Sustainability />
        <QualityStandards />
        <DubaiCTA />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
