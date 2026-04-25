"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const links = [
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between w-[90%] max-w-5xl px-6 py-3 bg-white backdrop-blur-md rounded-full shadow-sm border border-[#E5E5E5]">
      <Link href="/" className="flex items-center gap-2 font-bold tracking-tight uppercase hover:opacity-80 transition-opacity">
        <Image src="/peacockhill-logo.png" alt="Website Logo" width={160} height={90} className="h-12 w-auto" />
      </Link>
      <div className="hidden md:flex gap-6 text-sm font-medium text-black">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className={`transition-colors hover:text-gray-600 ${pathname === link.href ? "text-black font-bold" : ""}`}>
            {link.label}
          </Link>
        ))}
      </div>
      <div className="flex gap-2 items-center">
        <a
          href="https://peacockhill-lms.vercel.app/login"
          className="flex items-center gap-2 px-5 py-2 text-sm font-bold bg-[#dfbdff] text-[#3d1f5c] rounded-full hover:bg-[#d4a5ff] transition-all"
        >
          <span>Sign In & Sign Up</span>
        </a>
      </div>
    </nav>
  );
}
