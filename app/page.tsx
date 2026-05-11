import NavBar from "../components/NavBar";
import Hero from "../components/Hero";
import Problem from "../components/Problem";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import InventoryPreview from "../components/InventoryPreview";
import Testimonials from "../components/Testimonials";
import Pricing from "../components/Pricing";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main>
      <NavBar />
      <Hero />
      <Problem />
      <Features />
      <HowItWorks />
      <InventoryPreview />
      <Testimonials />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}