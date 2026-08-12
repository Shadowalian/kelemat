import { Printer, Heart, ArrowUp, Send, MessageSquareText } from 'lucide-react';
const logoUrl = '/assets/kelemat-brand-bg.png';

interface FooterProps {
  onNavigate: (tab: string) => void;
  onOpenCategoryDemo?: (categoryId: string) => void;
}

export default function Footer({ onNavigate, onOpenCategoryDemo }: FooterProps) {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-white/12 backdrop-blur-lg border-t border-white/25 pt-16 pb-8 text-left relative z-20" id="footer-section">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
        
        {/* Left column branding */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="w-9 h-9 rounded-xl overflow-hidden bg-white/12 backdrop-blur-sm border border-emerald-500/20 flex items-center justify-center shadow-lg shadow-emerald-500/10 shrink-0">
              <img 
                src={logoUrl} 
                alt="Kelemat Digitial Logo" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-lg tracking-wide bg-gradient-to-r from-amber-200 to-emerald-400 bg-clip-text text-transparent">
                KELEMAT PRINTING PRESS
              </span>
              <span className="text-[10px] font-mono tracking-widest text-amber-400/80 -mt-1 font-bold uppercase">
                Artisan Printing Press
              </span>
            </div>
          </div>
          <p className="text-white/85 text-xs sm:text-sm max-w-sm leading-relaxed font-light">
            Bringing elite weight, touch depth, gold stamping brilliance, and precision Indian calligraphy layouts straight to families and brands across India since 2016.
          </p>
        </div>

        {/* Middle column quick anchors */}
        <div className="md:col-span-3 space-y-3.5">
          <h5 className="font-mono text-white/85 font-bold tracking-widest text-[11px] uppercase">
            Quick Links
          </h5>
          <ul className="space-y-2 text-xs sm:text-sm">
            {[
              { label: 'About Us', tab: 'about' },
              { label: 'Our Services', tab: 'services' },
              { label: 'Gallery', tab: 'gallery' },
              { label: 'Get a Quote', tab: 'custom' },
              { label: 'Contact', tab: 'contact' },
            ].map(({ label, tab }) => (
              <li key={tab}>
                <button
                  onClick={() => onNavigate(tab)}
                  className="text-white/75 hover:text-emerald-400 font-medium transition text-left"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
          <h5 className="font-mono text-white/85 font-bold tracking-widest text-[11px] uppercase pt-3">
            Professional Services
          </h5>
          <ul className="space-y-2 text-xs sm:text-sm">
            {['Offset Printing', 'Digital Printing', 'Screen Printing', 'Flex Printing'].map((label, idx) => {
              const cats = ['offset', 'digital', 'screen', 'flex'];
              return (
                <li key={idx}>
                  <button
                    onClick={() => onOpenCategoryDemo ? onOpenCategoryDemo(cats[idx]) : onNavigate('home')}
                    className="text-white/75 hover:text-emerald-400 font-medium transition text-left"
                  >
                    {label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right column schedule */}
        <div className="md:col-span-4 space-y-3.5">
          <h5 className="font-mono text-white/85 font-bold tracking-widest text-[11px] uppercase">
            Press Operations Hours
          </h5>
          <div className="space-y-1 text-xs sm:text-sm text-white/75">
            <p className="flex justify-between">
              <span>Monday - Saturday:</span>
              <strong className="text-white/90">9:00 AM - 9:00 PM</strong>
            </p>
            <p className="flex justify-between">
              <span>Sunday shift:</span>
              <strong className="text-[#10b981] uppercase font-bold text-[10px]">Closed for Maintenance</strong>
            </p>
            <p className="pt-3 border-t border-emerald-500/5 text-[11.5px] leading-relaxed font-light">
              We partner with elite express couriers to deliver custom orders across Maharashtra and greater Indian subcontinents securely.
            </p>
          </div>
        </div>

      </div>

      {/* Extreme bottom copyright and credit */}
      <div className="max-w-7xl mx-auto px-6 border-t border-emerald-500/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-white/60">
        <div className="flex flex-col gap-1 items-center sm:items-start">
          <p className="uppercase text-center sm:text-left">
            © 2026 Kelemat Printing Press. All physical & structural copyrights reserved.
          </p>
          <p className="text-white/70 text-[11px] lowercase tracking-wide text-center sm:text-left">
            Designed by <strong className="text-white/80 font-semibold uppercase tracking-wider">BAYN Technologies</strong>
          </p>
        </div>

        <div className="flex items-center gap-4.5">
          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-1.5 hover:text-white transition group focus:outline-none uppercase"
          >
            <span>Retreat to Top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
