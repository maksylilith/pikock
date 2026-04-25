import React from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { Feather, ShieldCheck, Zap, Globe2 } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--color-off-white)] text-[var(--color-black)] overflow-x-hidden pt-12">
      <Nav />
      {/* Hero Section */}
      <section className="w-full min-h-[80vh] bg-[#6B4FA0] text-black flex flex-col justify-center px-6 md:px-10 relative pt-24 pb-20 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[50vw] h-[50vw] bg-black rounded-full blur-[150px] opacity-20 pointer-events-none mix-blend-screen animate-pulse"></div>
        <div className="max-w-5xl mx-auto w-full flex flex-col items-center text-center z-10 space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white bg-white/10 text-[11px] font-bold tracking-widest text-white uppercase">
            <Feather size={12} /> Our Story
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-[80px] font-black leading-[1.05] tracking-tight text-white">
            Rewiring Education for <br className="hidden md:block" />
            <span className="text-white">The Web3 Era</span>
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl leading-relaxed">
            Peacock Hill was built on a simple premise: learning should be rewarding, verifiable, and deeply integrated with the tools of the future. We merge AI intelligence with blockchain ownership.
          </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="w-full py-32 bg-[var(--color-white)] border-b border-[var(--color-border-gray)]">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Empowering the next <br />
                <span className="text-[var(--color-primary)]">billion learners.</span>
              </h2>
              <p className="text-lg text-[var(--color-text-gray)] leading-relaxed">
                Traditional education platforms capture your data and lock your achievements inside walled gardens. Peacock Hill flips the model. By utilizing the Algorand blockchain, we ensure that every milestone you reach becomes a permanent, portable asset. 
              </p>
              <div className="flex gap-4 pt-4">
                <button className="px-8 py-4 rounded-full bg-[var(--color-primary)] text-white font-bold text-sm hover:translate-y-[-2px] transition-all shadow-lg hover:shadow-xl">
                  Read our Manifesto
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[var(--color-border-gray)] rounded-2xl overflow-hidden border border-[var(--color-border-gray)]">
              <div className="bg-[var(--color-off-white)] p-10 hover:bg-white transition-colors duration-300">
                <Globe2 size={32} className="relative mb-6 text-[var(--color-primary)]" />
                <h3 className="text-xl font-bold mb-3">Global Access</h3>
                <p className="text-[var(--color-text-gray)] text-sm leading-relaxed">Breaking down borders to give anyone with an internet connection access to top-tier AI curriculum.</p>
              </div>
              <div className="bg-[var(--color-off-white)] p-10 hover:bg-white transition-colors duration-300">
                <ShieldCheck size={32} className="mb-6 text-[var(--color-primary)]" />
                <h3 className="text-xl font-bold mb-3">On-Chain Proof</h3>
                <p className="text-[var(--color-text-gray)] text-sm leading-relaxed">No more fake certificates. Your achievements are minted instantly and verifiably on Algorand.</p>
              </div>
              <div className="bg-[var(--color-off-white)] p-10 hover:bg-white transition-colors duration-300 sm:col-span-2">
                <Zap size={32} className="mb-6 text-[var(--color-primary)]" />
                <h3 className="text-xl font-bold mb-3">Instant Incentives</h3>
                <p className="text-[var(--color-text-gray)] text-sm leading-relaxed">Earn EDU tokens dynamically as you master new skills, turning your time and effort directly into tangible on-chain value.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-32 bg-[var(--color-off-white)] dotted-grid flex justify-center items-center">
         <div className="max-w-4xl mx-auto text-center px-6">
            <h2 className="text-4xl md:text-[56px] font-bold leading-tight mb-8">Ready to start earning?</h2>
            <p className="text-lg text-[var(--color-text-gray)] mb-10 max-w-2xl mx-auto">
               Join thousands of early adopters who are learning, building, and earning on Peacock Hill.
            </p>
            <button className="px-10 py-5 rounded-full bg-[var(--color-primary)] text-white font-black text-lg hover:scale-105 transition-transform shadow-[0_10px_40px_rgba(107,79,160,0.22)]">
               Join the Community Today
            </button>
         </div>
      </section>

      <Footer />
    </div>
  );
}
