"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { developer } from "@/data/portfolio";

const navLinks = [
  { label: "WORK", href: "#projects" },
  { label: "ABOUT", href: "#about" },
  { label: "SKILLS", href: "#skills" },
  { label: "CERTIFICATES", href: "#achievements" },
  { label: "CONTACT", href: "#contact" },
];

const socialLinks = [
  { label: "LinkedIn", href: developer.linkedin },
  { label: "GitHub", href: developer.github },
  { label: "LeetCode", href: developer.leetcode },
  { label: "View CV", href: developer.resumeFile },
  { label: "Download CV", href: developer.resumeFile, download: "Shivam_Raj_CV.pdf", title: "Download CV" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header className="hidden md:flex fixed top-0 inset-x-0 z-50 h-16 items-center justify-between px-10 bg-[#020010] border-b border-white/15">
        <button onClick={() => scrollTo("#home")} className="text-2xl font-black text-white" style={{ fontFamily: "'Orbitron', sans-serif" }}>SR.</button>
        <nav className="flex items-center gap-9" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          {[["Work", "#projects"], ["About", "#about"], ["Skills", "#skills"], ["Certificates", "#achievements"], ["Contact", "#contact"]].map(([t, h]) => (
            <button key={h} onClick={() => scrollTo(h)} className="text-base font-medium text-white/90">{t}</button>
          ))}
          <a href={developer.resumeFile} className="px-5 py-2 rounded-full bg-[#e0002f] text-white font-bold text-base">CV</a>
        </nav>
      </header>

      {/* Mobile Header (Simplified) */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center bg-[#020010] border-b border-white/15 pointer-events-auto">
        <button
          onClick={() => scrollTo("#home")}
          className="text-xl font-black text-white"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          SR.
        </button>
        
        <button
          className="flex flex-col gap-1.5 interactive group p-2 relative z-50"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {[0, 1].map((i) => (
            <span
              key={i}
              className={`block h-0.5 bg-white transition-all duration-500 ${
                i === 0
                  ? menuOpen ? "w-6 rotate-45 translate-y-2 bg-[#ff003c]" : "w-6"
                  : menuOpen ? "w-6 -rotate-45 bg-[#ff003c]" : "w-4 ml-auto"
              }`}
            />
          ))}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 100% 0)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden fixed inset-0 z-40 bg-[#050000] flex flex-col justify-center px-10 pointer-events-auto"
          >
            <nav className="flex flex-col gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                >
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-[28px] font-black text-white hover:text-[#ff003c] uppercase tracking-widest text-left interactive w-full transition-colors"
                    style={{ fontFamily: "'Orbitron', sans-serif" }}
                  >
                    {link.label}
                  </button>
                </motion.div>
              ))}
            </nav>
            
            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4">
              {socialLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.download ? undefined : "_blank"}
                  download={link.download}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                  className="text-lg font-bold text-white underline underline-offset-4 decoration-[#ff003c] interactive"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
