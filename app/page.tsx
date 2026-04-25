import React from "react";
import Nav from "./components/Nav";
import ModularStack from "./components/ModularStack";
import Footer from "./components/Footer";
import LoginCard from "./components/LoginCard";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--color-off-white)] text-[var(--color-black)] overflow-x-hidden pt-12">
      {/* 1. NAVBAR */}
      <Nav />

      {/* 2. HERO */}
      <section className="w-full min-h-screen bg-[#E8DFF5] text-black flex flex-col justify-center px-6 md:px-10 relative pt-24 pb-20">
        <div className="max-w-6xl mx-auto w-full flex flex-col items-start z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full border border-black bg-black text-[11px] font-bold tracking-widest text-white uppercase">
            <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
            POWERED BY ALGORAND
          </div>
          <h1 className="text-[clamp(3.5rem,8vw,6.5rem)] font-black leading-[1.05] tracking-tighter mb-8 text-black">
            Peacock Hill —<br/>
            The Learn-to-Earn<br/>
            <span className="text-[#6B4FA0]">Platform for AI and Web3</span>
          </h1>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 rounded-full bg-black text-white font-bold text-lg hover:-translate-y-1 hover:shadow-lg transition-transform">Get Started</button>
            <button className="px-8 py-4 rounded-full bg-black/10 text-black font-bold text-lg hover:-translate-y-1 hover:bg-black/15 transition-transform">Learn More</button>
          </div>
        </div>
        <div className="absolute top-[30%] right-[10%] w-[30vw] h-[30vw] bg-[#6B4FA0] rounded-full blur-[120px] opacity-20 pointer-events-none mix-blend-screen animate-pulse"></div>
      </section>

      {/* 3. STATS GRID */}
      <section className="w-full bg-[var(--color-white)] py-32 border-b border-[var(--color-border-gray)]">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-[var(--color-primary-soft)] text-[11px] font-bold tracking-widest text-[var(--color-primary)] uppercase">
            <div className="w-2 h-2 rounded-full bg-[var(--color-primary)]"></div>
            Scale Meets Ownership
          </div>
          <h2 className="text-4xl md:text-6xl font-bold leading-[1.1] mb-12">
            Infinitely scalable, fully composable,<br/>
            and purpose-built to power<br/>
            <span className="text-[var(--color-primary)]">the next generation of learners.</span>
          </h2>
          <div className="flex gap-4 mb-20">
            <button className="px-6 py-3 rounded-full bg-[var(--color-primary)] text-white font-bold hover:bg-[var(--color-primary-glow)] transition-colors">Join Peacock Hill</button>
            <button className="px-6 py-3 rounded-full border border-[var(--color-border-gray)] font-bold hover:bg-[var(--color-primary-soft)] transition-colors">Follow on X</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[var(--color-border-gray)] rounded-xl overflow-hidden border border-[var(--color-border-gray)]">
            <div className="bg-[var(--color-white)] p-12 flex flex-col justify-center items-start hover:bg-[var(--color-off-white)] transition-colors">
              <div className="text-6xl md:text-8xl font-black tracking-tighter mb-2 text-[var(--color-black)]">PoC Live</div>
              <div className="text-[var(--color-text-gray)] uppercase tracking-widest text-sm font-semibold">PROOF OF CONCEPT LIVE</div>
            </div>
            <div className="bg-[var(--color-white)] p-12 flex flex-col justify-center items-start hover:bg-[var(--color-off-white)] transition-colors">
              <div className="text-6xl md:text-8xl font-black tracking-tighter mb-2 text-[var(--color-black)]">3+</div>
              <div className="text-[var(--color-text-gray)] uppercase tracking-widest text-sm font-semibold">U.S. AFRICA AND EMERGING MARKETS</div>
            </div>
            <div className="bg-[var(--color-white)] p-12 flex flex-col justify-center items-start hover:bg-[var(--color-off-white)] transition-colors">
              <div className="text-6xl md:text-8xl font-black tracking-tighter mb-2 text-[var(--color-black)]">100%</div>
              <div className="text-[var(--color-text-gray)] uppercase tracking-widest text-sm font-semibold">EVERY BADGE MINTED ON ALGORAND</div>
            </div>
            <div className="bg-[var(--color-white)] p-12 flex flex-col justify-center items-start hover:bg-[var(--color-off-white)] transition-colors">
              <div className="text-6xl md:text-8xl font-black tracking-tighter mb-2 text-[var(--color-black)]">∞</div>
              <div className="text-[var(--color-text-gray)] uppercase tracking-widest text-sm font-semibold">BUILT ON ALGORAND BLOCKCHAIN</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MODULAR STACK */}
      <ModularStack />

      {/* 5. SPLIT 2-COLUMN (DEEPER TECH) */}
      <section className="w-full py-32 bg-[var(--color-white)] border-b border-[var(--color-border-gray)]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-16 item-center">
          <div className="flex flex-col items-start justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-[var(--color-primary-soft)] text-[11px] font-bold tracking-widest text-[var(--color-primary)] uppercase">
              PLATFORM
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-[52px] font-bold leading-[1.1] mb-10 text-[var(--color-black)]">
              Peacock Hill combines<br/>multiple specialized,<br/>interconnected features<br/>built for <span className="text-[var(--color-primary)]">real-world learners</span> at scale.
            </h2>
            <div className="flex gap-4">
              <button className="px-6 py-3 rounded-full bg-[var(--color-primary)] text-white font-bold hover:-translate-y-1 transition-all">Explore Platform</button>
              <button className="px-6 py-3 rounded-full border border-[var(--color-border-gray)] text-[var(--color-black)] font-bold hover:-translate-y-1 transition-all">Join Community</button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[var(--color-border-gray)] rounded-2xl border border-[var(--color-border-gray)] overflow-hidden">
            <div className="bg-[var(--color-white)] p-10 hover:bg-[var(--color-off-white)] transition-colors">
              <h3 className="text-xl font-bold mb-4 text-[var(--color-black)]">Education</h3>
              <p className="text-[var(--color-text-gray)] leading-relaxed">Comprehensive AI and Web3 curriculum for all levels.</p>
            </div>
            <div className="bg-[var(--color-white)] p-10 hover:bg-[var(--color-off-white)] transition-colors">
              <h3 className="text-xl font-bold mb-4 text-[var(--color-black)]">Token Rewards</h3>
              <p className="text-[var(--color-text-gray)] leading-relaxed">Earn EDU tokens for every lesson quiz and milestone.</p>
            </div>
            <div className="bg-[var(--color-white)] p-10 hover:bg-[var(--color-off-white)] transition-colors">
              <h3 className="text-xl font-bold mb-4 text-[var(--color-black)]">NFT Certificates</h3>
              <p className="text-[var(--color-text-gray)] leading-relaxed">Every achievement minted on-chain permanently.</p>
            </div>
            <div className="bg-[var(--color-white)] p-10 hover:bg-[var(--color-off-white)] transition-colors">
              <h3 className="text-xl font-bold mb-4 text-[var(--color-black)]">AI Labs</h3>
              <p className="text-[var(--color-text-gray)] leading-relaxed">Build and experiment with real AI tools inside the platform.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PARTNERS AND UNIFIED LOGIN */}
      <section className="w-full py-32 bg-[var(--color-off-white)] dotted-grid">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-2 lg:gap-24 items-center">
          
          {/* Left: One Login Pitch */}
          <div>
            <h2 className="text-5xl md:text-[56px] font-bold leading-[1.05] tracking-tight mb-8">
              One Login.<br/>All Access.
            </h2>
            <p className="text-lg text-[var(--color-text-gray)] mb-8">
              Students and admins share a singular unified portal. Connect your Web3 wallet or use email seamlessly to enter the ecosystem.
            </p>
            <ul className="space-y-4 font-medium text-lg text-[var(--color-black)] mb-10">
              <li className="flex gap-4 items-center">
                <span className="text-[var(--color-primary)] font-bold">✓</span> Web3 Wallet Connect (Algorand)
              </li>
              <li className="flex gap-4 items-center">
                <span className="text-[var(--color-primary)] font-bold">✓</span> NFT Badge Dashboard
              </li>
              <li className="flex gap-4 items-center">
                <span className="text-[var(--color-primary)] font-bold">✓</span> Role-Based Routing
              </li>
            </ul>
            <div className="p-6 border border-[var(--color-primary)] bg-[var(--color-primary)]/5 rounded-xl">
              <p className="text-sm font-semibold text-[var(--color-primary)] uppercase tracking-wide mb-2">SECURE & DECENTRALIZED</p>
              <p className="text-[var(--color-text-gray)] text-sm">Your identity is yours. Sign in once, access everything—whether you're a student earning badges or an admin managing the platform.</p>
            </div>
          </div>
          
          {/* Right: Login Card */}
          <LoginCard />
          
        </div>
      </section>

      {/* 7. FINAL CTA & FOOTER */}
      <footer className="w-full bg-[#E8DFF5] pt-32 pb-12 px-6 md:px-10 text-black relative overflow-hidden">
        <div className="absolute top-[-20%] left-[20%] w-[60vw] h-[60vw] bg-[#6B4FA0] rounded-full blur-[180px] opacity-[0.12] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between gap-16 relative z-10 mb-20">
          <div className="lg:w-1/3">
            <h2 className="text-5xl font-bold mb-6 leading-tight tracking-tight text-black">Start your<br/>journey today.</h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <input className="px-6 py-4 rounded-full bg-black/10 text-black border border-black/20 placeholder-black/50 w-full outline-none focus:border-[#6B4FA0] transition-colors" placeholder="Enter your email" />
              <button className="py-4 px-8 rounded-full bg-[#6B4FA0] text-white font-bold text-sm hover:bg-black transition-colors whitespace-nowrap">Join Now</button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 md:gap-16 text-sm">
            <div>
              <div className="font-bold text-black/60 mb-6 tracking-widest uppercase">LEARN</div>
              <ul className="space-y-4 text-black/70">
                <li className="hover:text-[#6B4FA0] transition-colors cursor-pointer">Courses</li>
                <li className="hover:text-[#6B4FA0] transition-colors cursor-pointer">NFT Badges</li>
                <li className="hover:text-[#6B4FA0] transition-colors cursor-pointer">Leaderboard</li>
                <li className="hover:text-[#6B4FA0] transition-colors cursor-pointer">Blog</li>
              </ul>
            </div>
            <div>
              <div className="font-bold text-black/60 mb-6 tracking-widest uppercase">BUILD</div>
              <ul className="space-y-4 text-black/70">
                <li className="hover:text-[#6B4FA0] transition-colors cursor-pointer">Docs</li>
                <li className="hover:text-[#6B4FA0] transition-colors cursor-pointer">API</li>
                <li className="hover:text-[#6B4FA0] transition-colors cursor-pointer">Token</li>
                <li className="hover:text-[#6B4FA0] transition-colors cursor-pointer">Wallet Connect</li>
              </ul>
            </div>
            <div>
              <div className="font-bold text-black/60 mb-6 tracking-widest uppercase">ECOSYSTEM</div>
              <ul className="space-y-4 text-black/70">
                <li className="hover:text-[#6B4FA0] transition-colors cursor-pointer">Partners</li>
                <li className="hover:text-[#6B4FA0] transition-colors cursor-pointer">Press</li>
                <li className="hover:text-[#6B4FA0] transition-colors cursor-pointer">Contact</li>
                <li className="hover:text-[#6B4FA0] transition-colors cursor-pointer">Brand Kit</li>
              </ul>
            </div>
            <div>
              <div className="font-bold text-black/60 mb-6 tracking-widest uppercase">SOCIALS</div>
              <ul className="space-y-4 text-black/70">
                <li className="hover:text-[#6B4FA0] transition-colors cursor-pointer">Discord</li>
                <li className="hover:text-[#6B4FA0] transition-colors cursor-pointer">Twitter / X</li>
                <li className="hover:text-[#6B4FA0] transition-colors cursor-pointer">LinkedIn</li>
                <li className="hover:text-[#6B4FA0] transition-colors cursor-pointer">Telegram</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto pt-8 border-t border-black/15 flex flex-col md:flex-row justify-between items-center text-xs text-black/50 gap-4">
          <div>© 2026 Peacock Hill. All rights reserved.</div>
          <div className="flex items-center gap-2">
             <div className="w-1.5 h-1.5 rounded-full bg-[#6B4FA0]"></div>
             POWERED BY ALGORAND
          </div>
        </div>
      </footer>
    </div>
  );
}
