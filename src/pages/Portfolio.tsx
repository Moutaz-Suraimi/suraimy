import React, { useEffect } from "react";
import FooterSection from "@/components/FooterSection";
import PortfolioSection from "@/components/PortfolioSection";
import Navbar from "@/components/Navbar";
import SEO from "@/components/SEO";

const Portfolio = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-transparent flex flex-col">
      <SEO />
      <Navbar />

      <main className="flex-1 w-full max-w-6xl mx-auto px-6 pt-20">
        <PortfolioSection />
      </main>

      <FooterSection />
    </div>
  );
};

export default Portfolio;
