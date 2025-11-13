import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import AboutSummary from "@/components/AboutSummary";
import SolutionsGrid from "@/components/SolutionsGrid";
import HybridDiagram from "@/components/HybridDiagram";
import Testimonials from "@/components/Testimonials";
import CTAFooter from "@/components/CTAFooter";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <AboutSummary />
      <SolutionsGrid />
      <HybridDiagram />
      <Testimonials />
      <CTAFooter />
      <Footer />
    </>
  );
}
