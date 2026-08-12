import { MessageCircle, Phone, ArrowUpRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface HomeCTAProps {
  onRequestQuote: () => void;
  onContact: () => void;
}

export default function HomeCTA({ onRequestQuote, onContact }: HomeCTAProps) {
  return (
    <section className="py-20 px-6" id="get-quote">
      <ScrollReveal>
        <div className="max-w-5xl mx-auto glass-panel rounded-3xl p-8 sm:p-12 text-center border border-white/35 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-emerald-500/10 pointer-events-none" />
          <div className="relative z-10">
            <span className="text-[11px] font-mono font-bold tracking-widest text-amber-400 uppercase">
              Ready to Print?
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white mt-3 mb-4 text-on-fluid">
              Let's Bring Your Design to Life
            </h2>
            <p className="text-white/85 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
              Get a free quote within hours. Share your specs on WhatsApp, upload a reference design,
              or use our AI card recommender to start instantly.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onRequestQuote}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-red-500 to-red-600 text-white font-heading font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-red-500/25 hover:scale-[1.02] transition-transform"
              >
                Request a Quote
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href="https://wa.me/917028111712"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-xl glass-panel hover:bg-white/25 text-white font-heading font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
              <button
                onClick={onContact}
                className="w-full sm:w-auto px-8 py-4 rounded-xl glass-panel hover:bg-white/25 text-white font-heading font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Contact Page
              </button>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
