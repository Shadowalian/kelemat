import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowUpRight, Sparkles, FolderOpen, Headphones } from 'lucide-react';

interface HomeHeroProps {
  onExploreServices: () => void;
  onRequestQuote: () => void;
}

export default function HomeHero({ onExploreServices, onRequestQuote }: HomeHeroProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subheadingRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(bannerRef.current, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.2 });
      gsap.fromTo(headingRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.2, ease: 'power4.out', delay: 0.4 });
      gsap.fromTo(subheadingRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.7 });
      gsap.fromTo(buttonsRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.9 });
    });
    return () => ctx.revert();
  }, []);

  return (
    <header className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-16 z-10" id="hero-section">
      <div className="max-w-5xl mx-auto px-6 text-center select-none relative z-10">
        <div
          ref={bannerRef}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass-panel text-amber-100 text-xs font-mono font-medium tracking-wider mb-8 cursor-default text-on-fluid"
          id="hero-badge"
        >
          <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
          <span>ESTD 2016 · AWARD-WINNING CRAFTSMANSHIP</span>
        </div>

        <h1
          ref={headingRef}
          className="font-heading font-bold text-[44px] sm:text-6xl md:text-7xl lg:text-[80px] leading-[1.05] tracking-tight text-white mb-7 text-on-fluid"
          id="hero-heading"
        >
          Kelemat Printing Press
          <br className="hidden sm:inline" />
          <span className="gradient-text-brand text-glow-gold block sm:inline mt-2 sm:mt-0">
            Where Color Meets Craft
          </span>
        </h1>

        <p
          ref={subheadingRef}
          className="max-w-2xl mx-auto text-white/90 font-sans text-sm sm:text-base md:text-lg leading-relaxed tracking-wide mb-11 text-on-fluid"
          id="hero-subheading"
        >
          From vibrant wedding invitations and premium corporate stationery to custom packaging,
          spot-UV marketing cards, and bold flex banners — we bring your vision to life with
          <span className="text-yellow-200 font-semibold"> gold-foil brilliance</span>,
          <span className="text-emerald-200 font-semibold"> rich emerald inks</span>, and
          <span className="text-red-200 font-semibold"> fiery precision</span>.
        </p>

        <div ref={buttonsRef} className="flex flex-col sm:flex-row items-center justify-center gap-4" id="hero-actions">
          <button
            onClick={onExploreServices}
            className="w-full sm:w-auto px-9 py-4 rounded-xl font-heading text-sm font-semibold tracking-wide bg-gradient-to-r from-red-500 via-red-600 to-orange-500 text-white flex items-center justify-center gap-2.5 shadow-xl shadow-red-500/30 hover:shadow-red-500/50 transition-all duration-300 hover:scale-[1.03] group border border-white/30"
          >
            <span>Explore Services</span>
            <FolderOpen className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          <button
            onClick={onRequestQuote}
            className="w-full sm:w-auto px-9 py-4 rounded-xl font-heading text-sm font-semibold tracking-wide glass-panel hover:bg-white/25 border-white/40 text-white flex items-center justify-center gap-2.5 transition-all duration-300 group text-on-fluid"
          >
            <span>Request a Quote</span>
            <ArrowUpRight className="w-4.5 h-4.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 hidden md:flex items-center gap-3 glass-panel px-5 py-2.5 rounded-full cursor-default select-none">
        <div className="w-2 h-2 rounded-full bg-emerald-400" />
        <span className="text-[11px] font-mono uppercase tracking-widest text-yellow-200 font-semibold flex items-center gap-2.5 text-on-fluid">
          <Headphones className="w-4 h-4" /> Operations Active · 9AM–9PM
        </span>
      </div>
    </header>
  );
}
