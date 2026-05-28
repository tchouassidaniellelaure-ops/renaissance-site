"use client";


import ScrollReveal from "./components/ScrollReveal";
import SupportSection from "./components/SupportSection";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

import MotivationCards from "./components/MotivationCards";

export default function Page() {
  return (
    <>
      <Navbar />

      <main className="bg-black text-white min-h-screen">

        <ScrollReveal>
          <Hero />
        </ScrollReveal>

        <ScrollReveal>
          <MotivationCards />
        </ScrollReveal>

        <ScrollReveal>
          <SupportSection />
        </ScrollReveal>

      </main>
    </>
  );
}