"use client";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/portfolio";

type Project = (typeof projects)[number] & { image?: string };

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  // Lock body scroll when modal is open
  useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("keydown", esc);
      document.body.style.overflow = originalStyle;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        key="overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        style={{ overscrollBehavior: 'contain' }}
        onClick={onClose}
        data-lenis-prevent
        onWheel={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
      >
        <motion.div
          key="modal"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#0c0712] rounded-3xl max-w-4xl w-full relative overflow-y-auto shadow-2xl max-h-[90vh]"
          style={{
            border: `1px solid ${project.color}33`,
            boxShadow: `0 20px 60px -10px ${project.color}40`
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 md:px-10 py-4 bg-[#0c0712] border-b border-white/15">
            <h2 className="text-xl md:text-3xl font-black uppercase tracking-tight leading-tight" style={{ color: project.color, fontFamily: "'Orbitron', sans-serif" }}>
              {project.name}
            </h2>
            <button onClick={onClose} autoFocus aria-label="Close" className="shrink-0 px-5 py-2.5 rounded-full border border-white/40 text-white text-base font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Close
            </button>
          </div>

          {/* Hero Image Section */}
          <div className="relative w-full overflow-hidden border-b border-white/15">
            {project.image ? (
              <img 
                src={project.image} 
                alt={project.name}
                className="w-full h-auto md:h-[300px] md:object-cover md:object-top block"
              />
            ) : (
              <div className="w-full h-full" style={{ backgroundColor: `${project.color}22` }} />
            )}
          </div>

          <div 
            className="p-5 md:p-10"
            style={{ overscrollBehavior: 'contain' }}
            data-lenis-prevent
        onWheel={(e) => e.stopPropagation()}
          >
            <p className="text-white text-xl md:text-2xl font-bold mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              {project.tagline}
            </p>

            {/* Description */}
            <p className="text-white/90 text-[17px] leading-relaxed mb-8 max-w-[68ch]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              {project.description}
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-10">
              {/* Features */}
              <div>
                <p className="text-lg font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Core Features
                </p>
                <ul className="space-y-3">
                  {project.features.map((feature, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.05 }}
                      className="flex items-start gap-3 text-base text-white/90"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style={{ background: project.color, boxShadow: `0 0 8px ${project.color}` }} />
                      <span className="leading-relaxed">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <p className="text-lg font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, i) => (
                    <motion.span
                      key={t}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 + i * 0.05 }}
                      className="px-3 py-1.5 rounded-full text-[15px] font-medium glass border"
                      style={{
                        borderColor: `${project.color}33`,
                        color: "#fff",
                        fontFamily: "'Space Grotesk', sans-serif",
                      }}
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>

            {/* Skills Demonstrated */}
            {project.skillsDemonstrated && project.skillsDemonstrated.length > 0 && (
              <div className="mb-10">
                <p className="text-lg font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Skills Demonstrated
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.skillsDemonstrated.map((skill: string, i: number) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.05 }}
                      className="px-4 py-2 rounded-full text-[15px] font-medium glass border border-[#ff003c]/20 text-white"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            )}

            {/* Links */}
            <div className="flex flex-col sm:flex-row gap-4">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-3 py-4 rounded-full font-bold text-base text-black transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_10px_30px_rgba(255,255,255,0.2)]"
                  style={{
                    background: `linear-gradient(135deg, ${project.color}, ${project.accentColor})`,
                    boxShadow: `0 8px 30px ${project.color}33`,
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Live Demo
                </a>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-3 py-4 rounded-full font-bold text-base text-white glass-strong border transition-all duration-300 hover:scale-[1.02]"
                style={{
                  borderColor: `${project.color}44`,
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub Code
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
