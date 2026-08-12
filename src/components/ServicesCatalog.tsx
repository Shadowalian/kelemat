import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Printer, 
  Layers, 
  Paintbrush, 
  Layout, 
  MessageSquareText, 
  Check, 
  X, 
  ArrowRight,
  Sparkle,
  PhoneCall,
  Flame,
  Star
} from 'lucide-react';
import { SERVICES_DATA, MainServiceCategory, SubService } from '../data/servicesData';

interface ServicesCatalogProps {
  onQuickInquiry: (productName: string) => void;
  initialSubServiceId?: string | null;
  onClearInitialSubService?: () => void;
  onNavigateToGalleryCategory?: (categoryId: string, subServiceId?: string) => void;
}

export default function ServicesCatalog({ 
  onQuickInquiry, 
  initialSubServiceId, 
  onClearInitialSubService,
  onNavigateToGalleryCategory
}: ServicesCatalogProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>("offset");
  const [selectedSubService, setSelectedSubService] = useState<SubService | null>(null);

  useEffect(() => {
    if (initialSubServiceId) {
      for (const cat of SERVICES_DATA) {
        const found = cat.items.find(sub => sub.id === initialSubServiceId);
        if (found) {
          setActiveCategoryId(cat.id);
          setSelectedSubService(found);
          break;
        }
      }
      onClearInitialSubService?.();
    }
  }, [initialSubServiceId, onClearInitialSubService]);

  // Match the icons based on string names dynamically
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Printer':
        return <Printer className="w-5 h-5" />;
      case 'Layers':
        return <Layers className="w-5 h-5" />;
      case 'Paintbrush':
        return <Paintbrush className="w-5 h-5" />;
      case 'Layout':
        return <Layout className="w-5 h-5" />;
      default:
        return <Printer className="w-5 h-5" />;
    }
  };

  const activeCategory = SERVICES_DATA.find(c => c.id === activeCategoryId) || SERVICES_DATA[0];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-12" id="services-catalog-portal-main">
      
      {/* Title & Slogan */}
      <div className="text-left mb-12">
        <span className="text-[10.5px] font-mono font-bold tracking-widest text-[#10b981] bg-emerald-950/40 border border-emerald-500/20 px-3 py-1 rounded inline-block uppercase mb-3">
          Our Unified Production Desk
        </span>
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
          Kelemat Professional Printing Services
        </h2>
        <p className="max-w-2xl text-white/85 text-xs sm:text-sm mt-3 leading-relaxed font-light">
          Experience supreme heavyweight paper stocks, hand-registered silkscreens, state-of-the-art German offset Heidelberg cylinders, and weather-proof high-contrast mega flex advertisements.
        </p>
      </div>

      {/* Main Corporate-style Navigation Cards (Reference Photo Inspired Grid-List) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white/12 backdrop-blur-md border border-emerald-500/10 rounded-2xl overflow-hidden shadow-2xl p-4 sm:p-6 lg:p-8" id="corporate-portal-wrapper">
        
        {/* Left Side Tab Navigation Column - (Like 'Corporate Banking', 'Loans for MSME', etc) */}
        <div className="lg:col-span-4 space-y-3 border-b lg:border-b-0 lg:border-r border-emerald-500/5 pb-6 lg:pb-0 lg:pr-6 flex flex-col justify-start">
          <span className="font-mono text-emerald-400/60 font-bold uppercase tracking-widest text-[10px] pl-2 block mb-2">
            Select Live Department
          </span>
          {SERVICES_DATA.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategoryId(cat.id);
                setSelectedSubService(null); // Reset detail preview on category change
              }}
              className={`w-full text-left p-4 rounded-xl font-heading flex items-center justify-between group outline-none ${
                activeCategoryId === cat.id 
                  ? 'bg-gradient-to-r from-emerald-900/60 to-teal-900/60 border border-emerald-500/40 text-white shadow-md shadow-emerald-500/10' 
                  : 'bg-[#060813]/40 border border-white/5 text-white/85 hover:text-white hover:border-emerald-500/15 hover:bg-[#0c0f24]/50'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-2.5 rounded-lg border ${
                  activeCategoryId === cat.id
                    ? 'bg-red-600/20 border-emerald-400 text-emerald-300'
                    : 'bg-white/12 border-white/10 text-white/75 group-hover:text-emerald-400'
                }`}>
                  {getCategoryIcon(cat.iconName)}
                </div>
                <div>
                  <h4 className="font-extrabold text-[13.5px] uppercase tracking-wide">
                    {cat.title}
                  </h4>
                  <p className="text-[10px] text-white/75 line-clamp-1 mt-0.5 group-hover:text-white/85 font-light">
                    {cat.description}
                  </p>
                </div>
              </div>
              <ArrowRight className={`w-4 h-4 ${
                activeCategoryId === cat.id 
                  ? 'text-emerald-400' 
                  : 'text-white/60 group-hover:text-white/85'
              }`} />
            </button>
          ))}

          {/* Quick Contact Box on bottom left sidebar */}
          <div className="mt-6 p-4 rounded-xl bg-emerald-950/10 border border-emerald-500/10 flex flex-col justify-between items-start gap-3">
            <div className="flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-[10.5px] font-mono uppercase tracking-widest text-white/90 font-bold">
                Direct Inquiry Active
              </span>
            </div>
            <p className="text-[11px] text-white/85 leading-relaxed font-light">
              Need custom volume pricing sheet structures or non-standard size quotes? Transfer the specs now.
            </p>
            <button
              onClick={() => onQuickInquiry("General " + activeCategory.title)}
              className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-heading font-bold text-[10.5px] uppercase tracking-wider flex items-center gap-1.5"
            >
              <span>Instant Call Desk</span>
            </button>
          </div>
        </div>

        {/* Right Side Cards Subsections Area - (Inspired by 'Working Capital', 'Term Finance' Grid Cards) */}
        <div className="lg:col-span-8 flex flex-col justify-between" id="corporate-portal-grid-area">
          <div>
            {/* Header detail of currently active main category */}
            <div className="mb-6 pb-4 border-b border-emerald-500/5 flex items-center justify-between gap-4">
              <div className="text-left">
                <span className="text-[9.5px] font-mono font-bold tracking-widest text-[#10b981] uppercase block mb-0.5">
                  PRINTING DIVISION
                </span>
                <h3 className="font-heading font-black text-xl text-white uppercase tracking-wider">
                  {activeCategory.title} Sub-Services
                </h3>
              </div>
              <div className="px-3 py-1 bg-emerald-950/10 rounded-lg border border-emerald-500/20 text-[10.5px] font-mono font-extrabold text-[#10b981] uppercase tracking-widest">
                {activeCategory.items.length} Live Items
              </div>
            </div>

            {/* Sub-Services Grid (Classic Bank Portal Cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="subsec-bento-grid">
              {activeCategory.items.map((sub, idx) => (
                <div
                  key={sub.id}
                  onClick={() => {
                    if (onNavigateToGalleryCategory) {
                      onNavigateToGalleryCategory(activeCategoryId, sub.id);
                    }
                  }}
                  className="group bg-white/12 backdrop-blur-md hover:bg-[#0a0d1d]/85 border border-[#3b0764]/20 hover:border-[#10b981]/60 rounded-xl p-4.5 cursor-pointer flex flex-col justify-between text-left relative overflow-hidden transition-all duration-300 active:scale-[0.98] select-none"
                >
                  <div className="space-y-3">
                    {/* Tiny decorative indicator */}
                    <div className="flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-1.5">
                        <Sparkle className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-[9.5px] font-mono tracking-widest text-white/75 uppercase font-semibold">
                          OPTION {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <span className="text-[9.5px] font-mono text-emerald-400 bg-emerald-950/30 px-2 py-0.5 rounded border border-emerald-500/10 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                        View Album
                      </span>
                    </div>

                    <div>
                      <h4 className="font-heading font-extrabold text-base text-white tracking-wide group-hover:text-emerald-300 transition-colors hidden-scroll-bar">
                        {sub.name}
                      </h4>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-emerald-500/5 flex items-center justify-between text-[11px] font-mono font-bold text-white/75 group-hover:text-white transition-colors">
                    <span className="uppercase tracking-wider">View Album</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#10b981]" />
                  </div>

                  {/* Absolute gradient bar on right edge */}
                  <div className="absolute right-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-emerald-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </div>

          <p className="text-[11px] font-mono text-white/60 text-left mt-8 uppercase tracking-widest">
            ★ click any sub-service to view the relevant high-resolution album section immediately.
          </p>
        </div>
      </div>

      {/* Modern Lightbox Overlay Sub-view with Demo Images and WhatsApp integration */}
      <AnimatePresence>
        {selectedSubService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 bg-white/20 backdrop-blur-xl z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-md"
            onClick={() => setSelectedSubService(null)}
          >
            <motion.div
              initial={{ scale: 1, y: 0 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 1, y: 0 }}
              className="glass-panel w-full max-w-2xl rounded-2xl p-5 sm:p-7 relative max-h-[92vh] overflow-y-auto border border-emerald-500/30 flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedSubService(null)}
                className="absolute top-4 right-4 p-2 bg-emerald-950/40 border border-emerald-500/20 text-white/85 hover:text-white rounded-lg hover:bg-emerald-900/60 transition-colors z-10"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-6">
                
                {/* Header details */}
                <div className="text-left mt-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold tracking-widest text-[#10b981] bg-emerald-950/60 px-3 py-1 rounded border border-emerald-500/15 uppercase">
                      DEMO BLUEPRINT SHEET
                    </span>
                    <span className="text-[10px] font-mono font-bold tracking-widest text-[#22c55e] bg-emerald-950/60 px-3 py-1 rounded border border-emerald-500/15 uppercase">
                      In-House Production Live
                    </span>
                  </div>
                  <h3 className="font-heading font-black text-2xl text-white tracking-wide uppercase mt-3">
                    {selectedSubService.name}
                  </h3>
                </div>

                {/* Grid image & specifications section */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                  
                  {/* Left Column: Authentic Printing Demo Image */}
                  <div className="sm:col-span-6 rounded-xl overflow-hidden aspect-[4/3] sm:aspect-square border border-emerald-500/20 bg-white/15 backdrop-blur-lg relative">
                    <img
                      src={selectedSubService.demoImage}
                      alt={selectedSubService.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Right Column: Custom specs */}
                  <div className="sm:col-span-6 space-y-4 text-left">
                    <p className="text-white/90 text-xs sm:text-sm leading-relaxed font-light">
                      {selectedSubService.description}
                    </p>

                    <div className="space-y-2 border-t border-b border-emerald-500/10 py-3.5 bg-white/10 p-3 rounded-lg">
                      <h5 className="text-[10px] font-mono text-emerald-400 font-extrabold uppercase tracking-widest">
                        Technical Sheet Guidelines
                      </h5>
                      <ul className="space-y-1.5">
                        {selectedSubService.specs.map((item, id) => (
                          <li key={id} className="text-xs text-white/90 flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Action buttons footer detail */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-emerald-500/10">
                  <button
                    onClick={() => {
                      onQuickInquiry(selectedSubService.name);
                      setSelectedSubService(null);
                    }}
                    className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-heading text-xs uppercase font-extrabold tracking-widest transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquareText className="w-4 h-4 fill-current" />
                    <span>Inquire via WhatsApp</span>
                  </button>
                  
                  <button
                    onClick={() => setSelectedSubService(null)}
                    className="py-3 px-4 rounded-xl bg-[#0b0c16]/80 hover:bg-white/20 border border-emerald-500/15 hover:border-emerald-500/40 text-white/85 hover:text-white font-heading text-xs uppercase font-bold tracking-widest transition-all"
                  >
                    <span>Back to Portal Shelf</span>
                  </button>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
