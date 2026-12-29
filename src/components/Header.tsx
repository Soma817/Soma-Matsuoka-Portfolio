"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const navLinks = [
  { href: "/#about", label: "About", index: "01" },
  { href: "/#project", label: "Projects", index: "02" },
  { href: "/#blog", label: "Blog", index: "03" },
  { href: "/#contact", label: "Contact", index: "04" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // モバイルメニューが開いているときは背景スクロールを防止
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isOpen
          ? "bg-[#0a0a0f]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-4 flex items-center justify-between">
        <Link href="/" className="text-lg font-black tracking-tight group inline-flex items-center gap-2">
          <span className="w-2 h-2 bg-gradient-to-br from-blue-500 via-indigo-500 to-cyan-400 transition-transform duration-300 group-hover:scale-125" />
          <span className="gradient-text">SOMA MATSUOKA</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-mono tracking-widest uppercase text-zinc-400 hover:text-white transition-colors duration-300 relative group inline-flex items-center gap-1.5"
            >
              <span className="text-cyan-400/60 group-hover:text-cyan-400 transition-colors">
                {link.index}
              </span>
              <span>{link.label}</span>
              <span className="absolute -bottom-1.5 left-0 w-0 h-[1.5px] bg-gradient-to-r from-blue-500 to-cyan-400 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden relative w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors"
          aria-label={isOpen ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={isOpen}
        >
          <div className="w-5 h-4 flex flex-col justify-between">
            <span
              className={`w-full h-0.5 bg-white rounded-full transition-all duration-300 origin-left ${
                isOpen ? "rotate-45 translate-x-1" : ""
              }`}
            />
            <span
              className={`w-full h-0.5 bg-white rounded-full transition-all duration-200 ${
                isOpen ? "opacity-0 scale-x-0" : ""
              }`}
            />
            <span
              className={`w-full h-0.5 bg-white rounded-full transition-all duration-300 origin-left ${
                isOpen ? "-rotate-45 translate-x-1" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile nav overlay & dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-[#0a0a0f]/95 backdrop-blur-2xl border-b border-white/10 shadow-2xl ${
          isOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col px-6 py-4 gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="text-zinc-300 hover:text-white hover:bg-white/5 px-3 py-2.5 rounded-lg text-sm font-mono tracking-wider uppercase transition-all flex items-center gap-3"
            >
              <span className="text-cyan-400/70 text-xs">{link.index}</span>
              <span>{link.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

