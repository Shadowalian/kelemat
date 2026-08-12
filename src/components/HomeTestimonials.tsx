import { Star, Quote } from 'lucide-react';
import ScrollReveal, { ScrollRevealItem, ScrollRevealStagger } from './ScrollReveal';
import { Testimonial } from '../types';

interface HomeTestimonialsProps {
  testimonials: Testimonial[];
}

export default function HomeTestimonials({ testimonials }: HomeTestimonialsProps) {
  if (!testimonials.length) return null;

  return (
    <section className="py-24 border-t border-white/15" id="testimonials">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal className="text-center mb-14">
          <span className="text-[11px] font-mono font-bold tracking-widest text-emerald-400 uppercase block mb-2">
            Client Voices
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white">
            Trusted by Brands & Families
          </h2>
          <p className="text-white/75 text-sm mt-3 max-w-lg mx-auto">
            Real feedback from wedding planners, food brands, and corporate clients across India.
          </p>
        </ScrollReveal>

        <ScrollRevealStagger className="grid grid-cols-1 md:grid-cols-2 gap-6" stagger={0.12}>
          {testimonials.map((t) => (
            <ScrollRevealItem key={t.id}>
              <article className="glass-panel rounded-2xl p-6 sm:p-7 h-full flex flex-col relative">
                <Quote className="w-8 h-8 text-amber-400/40 absolute top-5 right-5" />
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-white/90 text-sm leading-relaxed flex-grow italic">
                  "{t.comment}"
                </p>
                <div className="flex items-center gap-3 mt-6 pt-5 border-t border-white/15">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-full object-cover border-2 border-emerald-500/30"
                  />
                  <div>
                    <p className="font-heading font-bold text-white text-sm">{t.name}</p>
                    <p className="text-white/65 text-xs font-mono">{t.company}</p>
                  </div>
                </div>
              </article>
            </ScrollRevealItem>
          ))}
        </ScrollRevealStagger>
      </div>
    </section>
  );
}
