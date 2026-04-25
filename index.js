import { useState, useEffect } from "react";
import Head from "next/head";
import Header from "../components/layout/Header";
import Hero from "../components/home/Hero";
import PortfolioSection from "../components/portfolio/PortfolioSection";
import { AboutSection, ContactSection, Footer } from "../components/sections/ExtraSections";
import Scene3D from "../components/home/Scene3D";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading sequence
    setTimeout(() => setIsLoading(false), 2000);
  }, []);

  return (
    <div className="bg-bone min-h-screen text-ink selection:bg-blue-accent selection:text-bone overflow-x-hidden">
      <Head>
        <title>AETHER STUDIO | AI Creative Vision</title>
        <meta name="description" content="Exploring the boundaries of human imagination and neural networks." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* 3D Background */}
      <Scene3D />

      {/* Main Content */}
      <div className="relative z-10">
        <Header />
        
        <main>
          <Hero />
          <PortfolioSection />
          <AboutSection />
          <ContactSection />
        </main>

        <Footer />
      </div>

      {/* Simple Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 z-[100] bg-ink flex flex-col items-center justify-center p-6 text-center">
          <h1 className="font-display font-bold text-4xl md:text-6xl text-bone mb-4 animate-pulse">AETHER</h1>
          <div className="w-48 h-px bg-white/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-blue-accent animate-loading-bar" />
          </div>
          <p className="label-mono text-[10px] text-bone/30 mt-6 tracking-[0.5em] uppercase">INITIALIZING NEURAL NETWORKS</p>
        </div>
      )}
    </div>
  );
}
