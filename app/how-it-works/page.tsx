"use client";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { KeyRound, Map, Brain, Coins, Award, Globe2, CheckCircle } from "lucide-react";

const steps = [
  {
    number: "01", title: "Create Your Account", subtitle: "Sign up in 30 seconds",
    desc: "Register with your email or connect your Pera Wallet for instant Web3 access. No complicated setup, no KYC. Just you and your learning journey.",
    detail: ["Email or Wallet sign-in", "Role selection: Student or Educator", "Web3 identity assigned on Algorand"],
    Icon: KeyRound, color: "#39FF14", dark: false,
  },
  {
    number: "02", title: "Choose Your Learning Path", subtitle: "Personalized from day one",
    desc: "Take a quick skill assessment and our AI builds a custom curriculum. Choose from AI Fundamentals, Web3 Development, DeFi, NFTs, Smart Contracts, and more.",
    detail: ["AI skill assessment (5 min)", "Curated course roadmap", "Adjust pace anytime"],
    Icon: Map, color: "#39FF14", dark: true,
  },
  {
    number: "03", title: "Complete AI-Powered Lessons", subtitle: "Learn at your own pace",
    desc: "Work through interactive lessons, live coding environments, quizzes, and real-world simulations — all powered and monitored by our AI tutor.",
    detail: ["Video + interactive exercises", "AI tutor feedback in real-time", "Progress auto-saved to blockchain"],
    Icon: Brain, color: "#39FF14", dark: false,
  },
  {
    number: "04", title: "Earn EDU Tokens", subtitle: "Learning that literally pays",
    desc: "Every lesson, quiz pass, and challenge completed earns you EDU tokens automatically. Tokens are deposited to your wallet on-chain — no claiming, no waiting.",
    detail: ["Auto-distributed on completion", "Bonus multipliers for streaks", "Withdraw to any Algorand wallet"],
    Icon: Coins, color: "#39FF14", dark: true,
  },
  {
    number: "05", title: "Mint Your NFT Certificates", subtitle: "Proof of work, on-chain forever",
    desc: "Finish a module and instantly mint a unique NFT certificate on Algorand. Share it on LinkedIn, use it in job applications, or display it in your digital portfolio.",
    detail: ["1 NFT per course module", "Verifiable on Algorand explorer", "Transferable & shareable"],
    Icon: Award, color: "#39FF14", dark: false,
  },
  {
    number: "06", title: "Join the Ecosystem", subtitle: "A community of builders",
    desc: "Access the AI Labs sandbox, contribute to DAO discussions, collaborate with 346K+ learners, and unlock partner opportunities with 150+ ecosystem companies.",
    detail: ["AI Labs sandbox access", "DAO governance participation", "Partner network & job board"],
    Icon: Globe2, color: "#39FF14", dark: true,
  },
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-black text-[var(--color-primary)]">
      <Nav />

      {/* Hero */}
      <section className="w-full min-h-[60vh] bg-[#6B4FA0] text-white flex flex-col justify-center items-center px-6 pt-32 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white rounded-full blur-[160px] opacity-15 pointer-events-none" />
        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full border border-white bg-white/10 text-[11px] font-bold tracking-widest text-white uppercase">
            <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
            Your Journey
          </div>
          <h1 className="text-[clamp(3rem,7vw,5.5rem)] font-black leading-[1.05] tracking-tighter mb-6 text-white">
            How Peacock Hill<br />
            <span className="text-white">actually works.</span>
          </h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            From sign-up to on-chain credentials — six clear steps to transform your skills and income.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="w-full py-0">
        {steps.map((step, i) => (
          <div key={i} className="w-full py-20 px-6 md:px-10" style={{ backgroundColor: step.dark ? "#181818" : "#FFFFFF", color: step.dark ? "#39FF14" : "#000" }}>
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <div className="inline-block text-[11px] font-black uppercase tracking-widest px-3 py-1 rounded-full mb-4" style={{ backgroundColor: `${step.color}20`, color: step.color }}>
                  Step {step.number}
                </div>
                <p className="text-sm font-semibold mb-2 opacity-50">{step.subtitle}</p>
                <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-[1.1] mb-5">{step.title}</h2>
                <p className="text-base leading-relaxed mb-8 opacity-60">{step.desc}</p>
                <ul className="flex flex-col gap-3">
                  {step.detail.map((d, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm opacity-80">
                      <CheckCircle size={16} style={{ color: step.color }} className="flex-shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={i % 2 === 1 ? "md:order-1" : ""}>
                <div
                  className="w-full aspect-[4/3] rounded-3xl flex flex-col items-center justify-center relative overflow-hidden"
                  style={{
                    background: step.dark
                      ? `radial-gradient(ellipse at center, ${step.color}20 0%, #4A3571 70%)`
                      : `radial-gradient(ellipse at center, ${step.color}14 0%, #F5F1E8 70%)`,
                    border: `1px solid ${step.color}30`,
                  }}
                >
                  <div className="absolute w-48 h-48 rounded-full blur-3xl opacity-20" style={{ backgroundColor: step.color }} />
                  <div className="relative z-10 w-20 h-20 rounded-2xl flex items-center justify-center mb-4" style={{ backgroundColor: `${step.color}20`, border: `1px solid ${step.color}40` }}>
                    <step.Icon size={36} style={{ color: step.color }} />
                  </div>
                  <div className="relative z-10 px-4 py-2 rounded-full text-sm font-bold" style={{ backgroundColor: `${step.color}20`, color: step.color }}>
                    {step.subtitle}
                  </div>
                  <div className="relative z-10 text-[110px] font-black opacity-[0.04] absolute bottom-0 right-4 leading-none select-none" style={{ color: step.color }}>
                    {step.number}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="w-full py-24 bg-black text-[var(--color-primary)] text-center px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-4">Your first step starts today.</h2>
          <p className="text-[var(--color-primary)]/60 text-lg mb-8">346,000 learners already started their journey. Don&apos;t wait.</p>
          <button className="px-10 py-4 bg-[var(--color-primary)] text-black font-black rounded-full text-lg hover:scale-105 transition-transform">
            Create Free Account →
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
