import React, { useEffect } from "react";
import FooterSection from "@/components/FooterSection";
import PackagesSection from "@/components/PackagesSection";
import Navbar from "@/components/Navbar";
import SEO from "@/components/SEO";

const Packages = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-transparent flex flex-col">
      <SEO />
      <Navbar />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-20">
        <PackagesSection />
      </main>

      <FooterSection />
    </div>
  );
};

export default Packages;
