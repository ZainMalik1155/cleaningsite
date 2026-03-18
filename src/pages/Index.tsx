import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CursorSparkle from "@/components/CursorSparkle";
import HeroSection from "@/components/home/HeroSection";
import TrustSection from "@/components/home/TrustSection";
import ServicesSection from "@/components/home/ServicesSection";
import BeforeAfterSection from "@/components/home/BeforeAfterSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import ProcessSection from "@/components/home/ProcessSection";
import ReviewsSection from "@/components/home/ReviewsSection";
import PortfolioSection from "@/components/home/PortfolioSection";
import FAQSection from "@/components/home/FAQSection";
import BlogPreviewSection from "@/components/home/BlogPreviewSection";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <CursorSparkle />
      <Navbar />
      <main>
        <HeroSection />
        <TrustSection />
        <ServicesSection />
        <BeforeAfterSection />
        <WhyChooseUsSection />
        <ProcessSection />
        <ReviewsSection />
        <PortfolioSection />
        <FAQSection />
        <BlogPreviewSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
