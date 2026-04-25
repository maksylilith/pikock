"use client";
import React, { useState } from "react";
import {
  BarChart3, GraduationCap, Trophy, Home, BookOpen, Coins, Award,
  Bot, Settings, ChevronRight, Play, CheckCircle, Target,
  Link2, Zap, Leaf, Gem, Shield, Dna, Globe, Medal,
  TrendingUp, Wallet, User
} from "lucide-react";

const tabs = [
  { id: "dashboard", label: "Dashboard", Icon: BarChart3, color: "#39FF14" },
  { id: "courses", label: "AI Courses", Icon: GraduationCap, color: "#39FF14" },
  { id: "rewards", label: "NFT Rewards", Icon: Trophy, color: "#39FF14" },
];

function DashboardScreen() {
  return (
    <div className="w-full h-full flex flex-col bg-black text-[--color-primary] overflow-hidden font-sans">
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <span className="text-lg font-bold tracking-tight">Peacock Hill</span>
          <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-[var(--color-primary-soft)]/20 text-[var(--color-primary-soft)] uppercase tracking-widest">Beta</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[var(--color-primary-soft)] to-[var(--color-primary)] flex items-center justify-center">
            <User size={12} className="text-black" />
          </div>
        </div>
      </div>
      <div className="flex flex-1 overflow-hidden">
        <div className="hidden md:flex flex-col gap-1 w-44 px-3 py-4 border-r border-white/10 text-xs" style={{ background: "#181818" }}>
          {[
            { Icon: Home, label: "Home", active: true },
            { Icon: BookOpen, label: "My Courses" },
            { Icon: Award, label: "Badges" },
            { Icon: Coins, label: "Tokens" },
            { Icon: Bot, label: "AI Lab" },
            { Icon: Settings, label: "Settings" },
          ].map(({ Icon, label, active }, i) => (
            <div key={i} className={`flex items-center gap-2.5 px-3 py-2 rounded-lg cursor-pointer ${active ? "bg-[var(--color-primary-soft)]/18 text-[var(--color-primary-soft)] font-semibold" : "text-white/45 hover:text-white/75"}`}>
              <Icon size={13} />
              <span>{label}</span>
            </div>
          ))}
        </div>
        <div className="flex-1 p-5 overflow-auto" style={{ background: "#181818" }}>
          <p className="text-white/50 text-xs mb-1">Good morning,</p>
          <h3 className="text-xl font-bold mb-5">Alex Rivera</h3>
          <div className="grid grid-cols-3 gap-3 mb-5">
            {[
              { label: "Lessons Done", value: "147", Icon: BookOpen, color: "#6B4FA0" },
              { label: "EDU Tokens", value: "2,840", Icon: Coins, color: "#7C5BA6" },
              { label: "NFT Badges", value: "12", Icon: Award, color: "#9B8BA8" },
            ].map((stat, i) => (
              <div key={i} className="bg-white/5 rounded-xl p-3 border border-white/10">
                <stat.Icon size={14} style={{ color: stat.color }} className="mb-2" />
                <div className="text-lg font-bold" style={{ color: stat.color }}>{stat.value}</div>
                <div className="text-[10px] text-white/50 uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-[var(--color-primary-soft)]/15 to-[var(--color-primary)]/10 border border-[var(--color-primary-soft)]/30 rounded-xl p-4 mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold text-[var(--color-primary-soft)] uppercase tracking-widest">Continue Learning</span>
              <span className="text-[10px] text-white/40">68%</span>
            </div>
            <p className="text-sm font-semibold mb-3">Intro to Web3 Smart Contracts</p>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[var(--color-primary-soft)] to-[var(--color-primary)] rounded-full" style={{ width: "68%" }} />
            </div>
          </div>
          <div className="text-[10px] text-white/30 uppercase tracking-widest mb-2">Recent Activity</div>
          <div className="flex flex-col gap-2">
            {[
              { msg: "Completed Module 5 – DeFi Protocols", time: "2h ago", dot: "#6B4FA0" },
              { msg: "Earned 'Blockchain Explorer' NFT Badge", time: "Yesterday", dot: "#7C5BA6" },
              { msg: "Withdrew 500 EDU tokens to wallet", time: "2 days ago", dot: "#9B8BA8" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 text-xs text-white/55">
                <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: item.dot }} />
                <span className="flex-1">{item.msg}</span>
                <span className="text-white/35 whitespace-nowrap">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CoursesScreen() {
  return (
    <div className="w-full h-full flex flex-col bg-black text-white overflow-hidden font-sans">
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <BookOpen size={12} className="text-white/30" />
          <span className="text-xs text-white/30">Courses</span>
          <ChevronRight size={10} className="text-white/20" />
          <span className="text-xs font-semibold text-[var(--color-primary-soft)]">Web3 Fundamentals</span>
        </div>
        <div className="flex items-center gap-2 bg-[var(--color-primary-soft)]/15 border border-[var(--color-primary-soft)]/30 rounded-full px-3 py-1">
          <Bot size={11} className="text-[var(--color-primary-soft)]" />
          <span className="text-[var(--color-primary-soft)] text-[10px] font-bold">AI Tutor Active</span>
        </div>
      </div>
      <div className="flex flex-1 overflow-hidden">
        <div className="hidden md:flex flex-col w-44 border-r border-white/10 px-3 py-4 gap-1">
          <div className="text-[9px] text-white/25 uppercase tracking-widest px-3 mb-2">Modules</div>
          {[
            { n: "01", title: "Blockchain Basics", done: true },
            { n: "02", title: "Smart Contracts", done: true },
            { n: "03", title: "DeFi Protocols", active: true },
            { n: "04", title: "NFT Standards" },
            { n: "05", title: "Algorand Stack" },
          ].map((m, i) => (
            <div key={i} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs cursor-pointer ${m.active ? "bg-[var(--color-primary-soft)]/18 text-[var(--color-primary-soft)] font-semibold" : m.done ? "text-white/35" : "text-white/20"}`}>
              <span className="font-mono text-[9px]">{m.n}</span>
              <span className="truncate">{m.title}</span>
              {m.done && <CheckCircle size={10} className="ml-auto text-[var(--color-primary-soft)]" />}
            </div>
          ))}
        </div>
        <div className="flex-1 p-5 overflow-auto flex flex-col gap-4">
          <div className="relative w-full aspect-video bg-gradient-to-br from-[#6B4FA0] to-[#3E2B5F] rounded-xl border border-[var(--color-primary-soft)]/30 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary-soft)]/12 to-transparent" />
            <div className="relative z-10 flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-[var(--color-primary)] flex items-center justify-center shadow-lg shadow-[rgba(107,79,160,0.35)]">
                <Play size={18} className="text-white ml-0.5" />
              </div>
              <span className="text-xs text-white/40">Module 3 – DeFi Protocols</span>
            </div>
            <div className="absolute bottom-3 left-3 right-3 h-1 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-soft)] rounded-full" style={{ width: "40%" }} />
            </div>
          </div>
          <div className="bg-white/5 border border-[var(--color-primary-soft)]/30 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Target size={11} className="text-[var(--color-primary-soft)]" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-primary-soft)]">Quick Quiz</span>
            </div>
            <p className="text-sm font-semibold mb-3">What is the primary benefit of DeFi lending protocols?</p>
            <div className="flex flex-col gap-2">
              {["Faster fiat transactions", "Permissionless borrowing & lending", "Centralized custody", "Lower gas only"].map((opt, i) => (
                <div key={i} className={`px-3 py-2 rounded-lg text-xs cursor-pointer border ${i === 1 ? "border-white bg-black text-white font-semibold" : "border-white/10 text-white/35"}`}>
                  {opt}
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-soft)] flex items-center justify-center flex-shrink-0">
              <Bot size={13} className="text-white" />
            </div>
            <div className="bg-[var(--color-primary-soft)]/15 border border-[var(--color-primary-soft)]/20 rounded-xl rounded-tl-none px-4 py-3 text-xs text-white/70 max-w-xs">
              Great work! DeFi removes intermediaries via smart contracts. Ready for the next concept?
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RewardsScreen() {
  const badges = [
    { Icon: Link2, name: "Chain Master", rarity: "Rare" },
    { Icon: Zap, name: "Speed Coder", rarity: "Epic" },
    { Icon: Leaf, name: "Eco Builder", rarity: "Common" },
    { Icon: Gem, name: "DeFi Wizard", rarity: "Legendary" },
    { Icon: Target, name: "Algo Expert", rarity: "Rare" },
    { Icon: Shield, name: "Auditor", rarity: "Epic" },
    { Icon: Dna, name: "AI Pioneer", rarity: "Legendary" },
    { Icon: Globe, name: "Web3 Grad", rarity: "Common" },
  ];

  return (
    <div className="w-full h-full flex flex-col bg-black text-white overflow-hidden font-sans">
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Trophy size={14} className="text-[var(--color-primary-soft)]" />
          <span className="text-sm font-bold">NFT Rewards & Tokens</span>
        </div>
        <div className="flex items-center gap-2 bg-[var(--color-primary-soft)]/15 border border-[var(--color-primary-soft)]/30 rounded-full px-3 py-1">
          <Coins size={12} className="text-[var(--color-primary-soft)]" />
          <span className="text-xs font-bold text-[var(--color-primary-soft)]">2,840 EDU</span>
        </div>
      </div>
      <div className="flex-1 overflow-auto p-5">
        <div className="grid grid-cols-2 gap-3 mb-5">
          {[
            { label: "Earned this month", value: "+640", sub: "EDU tokens", color: "#6B4FA0", Icon: TrendingUp },
            { label: "Badges Minted", value: "12", sub: "on Algorand", color: "#7C5BA6", Icon: Award },
          ].map((s, i) => (
            <div key={i} className="rounded-xl p-4 border" style={{ backgroundColor: `${s.color}08`, borderColor: `${s.color}30` }}>
              <s.Icon size={14} style={{ color: s.color }} className="mb-2" />
              <div className="text-xl font-black" style={{ color: s.color }}>{s.value}</div>
              <div className="text-[10px] text-white/50 mt-0.5">{s.label}</div>
              <div className="text-[9px] uppercase tracking-widest mt-1" style={{ color: s.color }}>{s.sub}</div>
            </div>
          ))}
        </div>
        <div className="text-[10px] text-white/30 uppercase tracking-widest mb-3">Your NFT Badges</div>
        <div className="grid grid-cols-4 gap-2 mb-5">
          {badges.map((badge, i) => (
            <div key={i} className="flex flex-col items-center gap-1 p-2 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:border-[var(--color-primary-soft)]/40 transition-all group">
              <badge.Icon size={18} className="group-hover:scale-110 transition-transform text-white/60" />
              <div className="text-[8px] text-center text-white/40 leading-tight">{badge.name}</div>
              <div className={`text-[7px] font-bold uppercase ${badge.rarity === "Legendary" ? "text-[var(--color-primary-soft)]" : badge.rarity === "Epic" ? "text-[var(--color-primary)]" : badge.rarity === "Rare" ? "text-[var(--color-primary-glow)]" : "text-white/25"}`}>
                {badge.rarity}
              </div>
            </div>
          ))}
        </div>
        <div className="text-[10px] text-white/30 uppercase tracking-widest mb-2">Top Earners This Week</div>
        <div className="flex flex-col gap-1.5">
          {[
            { rank: 1, name: "Sarah K.", tokens: "1,240 EDU" },
            { rank: 2, name: "Alex R.", tokens: "2,840 EDU", you: true },
            { rank: 3, name: "Marcus T.", tokens: "890 EDU" },
          ].map((l, i) => (
            <div key={i} className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs ${l.you ? "bg-[var(--color-primary-soft)]/10 border border-[var(--color-primary-soft)]/30" : "bg-white/5"}`}>
              <Medal size={12} style={{ color: i === 0 ? "#FFD700" : i === 1 ? "#C0C0C0" : "#CD7F32" }} />
              <span className={`flex-1 ${l.you ? "font-bold text-[var(--color-primary-soft)]" : "text-white/50"}`}>{l.name} {l.you && "(You)"}</span>
              <span className="text-white/30 text-[10px]">{l.tokens}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ModularStack() {
  return (
    <section className="w-full py-32 border-b border-[#6B4FA0] overflow-hidden" style={{ background: "#6B4FA0" }}>
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 border border-white/40 rounded-full text-[11px] font-bold tracking-widest text-white bg-white/10">
            <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
            THE PLATFORM FOR AI LEARNERS
          </div>
          <h2 className="text-5xl md:text-7xl font-bold leading-[1.05] tracking-tighter text-white mb-5">
            Peacock Hill&apos;s<br />
            <span className="text-white">
              Modular Stack
            </span>
          </h2>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            Three powerful modules, one unified platform — built for the next generation of learners.
          </p>
        </div>

        <div className="w-full rounded-2xl overflow-hidden shadow-2xl" style={{ border: "1px solid rgba(255,255,255,0.12)", boxShadow: "0 40px 120px rgba(0,0,0,0.4), 0 0 60px rgba(232,223,245,0.08)" }}>
          <div className="flex items-center gap-3 px-4 py-3" style={{ backgroundColor: "rgba(62,43,95,0.95)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
              <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
              <div className="w-3 h-3 rounded-full bg-[#28C840]" />
            </div>
            <div className="flex-1 flex items-center gap-2 bg-white/5 rounded-lg px-3 py-1.5">
              <Shield size={10} className="text-[var(--color-primary-soft)]" />
              <span className="text-white/30 text-xs font-mono">
                app.peacockhill.io/dashboard
              </span>
            </div>
          </div>
          <div className="w-full bg-black flex items-center justify-center">
            <img 
              src="/peacock_dashboard_demo.webp" 
              alt="Peacock Hill Dashboard Demo" 
              className="w-full object-contain"
              style={{ maxHeight: "600px" }}
            />
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {[
            { Icon: Zap, text: "Algorand-powered", color: "#6B4FA0" },
            { Icon: Bot, text: "AI-personalized learning", color: "#7C5BA6" },
            { Icon: Award, text: "On-chain NFT certificates", color: "#9B8BA8" },
            { Icon: Coins, text: "Learn-to-earn EDU tokens", color: "#E8DFF5" },
          ].map((pill, i) => (
            <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold" style={{ backgroundColor: `${pill.color}12`, border: `1px solid ${pill.color}30`, color: pill.color }}>
              <pill.Icon size={13} />
              {pill.text}
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
