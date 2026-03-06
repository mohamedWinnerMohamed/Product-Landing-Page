import React from "react";
import HeroSection from "../components/sections/HeroSection";
import FeaturesSection from "../components/sections/FeaturesSection";
import ShowcaseSection from "../components/sections/ShowcaseSection";
import TestimonialsSection from "../components/sections/TestimonialsSection";
import PricingSection from "../components/sections/PricingSection";
import CtaSection from "../components/sections/CtaSection";
import Footer from "../components/layout/Footer";

const Home = () => {
  return (
    <div className="font-sans text-slate-100 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <HeroSection />
      <FeaturesSection />
      <ShowcaseSection />
      <TestimonialsSection />
      <div className="bg-white">
        <PricingSection />
        <CtaSection />
        <Footer />
      </div>
    </div>
  );
};

export default Home;
