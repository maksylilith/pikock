"use client";
import { Feather } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#E8DFF5] pt-20 pb-10 px-6 md:px-10 text-black relative overflow-hidden">
      <div className="absolute top-[-20%] left-[20%] w-[60vw] h-[60vw] bg-[#6B4FA0] rounded-full blur-[180px] opacity-[0.08] pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between gap-10 mb-16">
          <div className="md:w-1/3">
            <div className="flex items-center gap-2 font-black text-2xl tracking-tight mb-3">
              <Feather size={24} className="text-[#6B4FA0]" />
            </div>
            <p className="text-black/70 text-sm leading-relaxed max-w-xs">
              The learn-to-earn platform for AI &amp; Web3. Powered by Algorand.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
            {[
              { heading: "LEARN", items: ["Courses", "NFT Badges", "Leaderboard", "Blog"] },
              { heading: "BUILD", items: ["Docs", "API", "Token", "Wallet Connect"] },
              { heading: "ECOSYSTEM", items: ["Partners", "Press", "Contact", "Brand Kit"] },
              { heading: "SOCIALS", items: ["Discord", "Twitter / X", "LinkedIn", "Telegram"] },
            ].map((col) => (
              <div key={col.heading}>
                <div className="font-bold text-black/65 mb-5 tracking-widest uppercase text-xs">{col.heading}</div>
                <ul className="space-y-3 text-black/50">
                  {col.items.map((item) => (
                    <li key={item} className="hover:text-[#6B4FA0] transition-colors cursor-pointer text-xs">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="pt-6 border-t border-black/10 flex flex-col md:flex-row justify-between items-center text-xs text-black/45 gap-3">
          <div>&copy; 2026. All rights reserved.</div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#6B4FA0]" />
            POWERED BY ALGORAND
          </div>
        </div>
      </div>
    </footer>
  );
}
