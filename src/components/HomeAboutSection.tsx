import { ArrowRight, Award, Heart, Shield, Sparkles, Users } from 'lucide-react';
import ScrollReveal, { ScrollRevealItem, ScrollRevealStagger } from './ScrollReveal';
import { TeamMember } from '../types';

interface HomeAboutSectionProps {
  team: TeamMember[];
  onLearnMore: () => void;
}

const VALUES = [
  {
    icon: Award,
    title: 'Premium Quality',
    desc: 'Heidelberg offset presses and imported 450 GSM stocks for every order.',
    color: 'text-amber-400',
  },
  {
    icon: Heart,
    title: 'Client First',
    desc: 'Dedicated WhatsApp support from design proof to doorstep delivery.',
    color: 'text-red-400',
  },
  {
    icon: Shield,
    title: 'Trusted Since 2016',
    desc: '5000+ completed orders for weddings, corporates, and brands across India.',
    color: 'text-emerald-400',
  },
  {
    icon: Sparkles,
    title: 'Creative Excellence',
    desc: 'Gold foil, spot UV, embossing, and custom pre-press design studio.',
    color: 'text-yellow-300',
  },
];

export default function HomeAboutSection({ team, onLearnMore }: HomeAboutSectionProps) {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6" id="about-us">
      <ScrollReveal className="text-center mb-16">
        <span className="text-[11px] font-mono font-bold tracking-widest text-amber-400 uppercase block mb-2">
          About Kelemat
        </span>
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight text-on-fluid">
          Where Tradition Meets <span className="gradient-text-brand">Modern Print</span>
        </h2>
        <p className="max-w-2xl mx-auto text-white/85 text-sm sm:text-base mt-4 leading-relaxed">
          Founded in 2016 in Maharashtra, Kelemat Printing Press grew from a family letterpress workshop
          into a full-scale production house serving weddings, corporates, and retail brands nationwide.
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16 items-center">
        <ScrollReveal direction="left">
          <div className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5">
            <h3 className="font-heading font-bold text-2xl text-white">Our Story</h3>
            <p className="text-white/85 text-sm leading-relaxed">
              <strong className="text-amber-200">Nikhil Pisal</strong> started Kelemat with a single offset machine
              and a belief that every invitation, card, and package should feel as special as the moment it represents.
            </p>
            <p className="text-white/85 text-sm leading-relaxed">
              Today, guided by <strong className="text-emerald-200">Nishant Pisal</strong>, our creative pre-press team
              pairs digital design tools with physical gold-stamping, silkscreen, and multi-color Heidelberg runs —
              delivering award-level print quality at scale.
            </p>
            <ul className="space-y-2 text-sm text-white/80">
              {[
                '4-color offset & digital print divisions',
                'In-house design, proofing & quality control',
                'Nationwide express courier partnerships',
                'Same-day quotes via WhatsApp',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {item}
                </li>
              ))}
            </ul>
            <button
              onClick={onLearnMore}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass-panel hover:bg-white/25 text-sm font-heading font-semibold text-white transition-all group"
            >
              Full About & Contact
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right" delay={0.15}>
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-white/30 shadow-xl">
            <img
              src="/assets/kelemat-brand-bg.png"
              alt="Kelemat Printing Press studio"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-red-900/40 via-transparent to-emerald-900/20" />
            <div className="absolute bottom-0 left-0 right-0 p-6 glass-panel rounded-none border-0 border-t border-white/20">
              <p className="font-mono text-[10px] text-amber-300 uppercase tracking-widest mb-1">Maharashtra, India</p>
              <p className="font-heading text-lg text-white font-bold text-on-fluid">
                "Your Idea, Our Printing — Your Brand, Our Responsibility."
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <ScrollRevealStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16" stagger={0.08}>
        {VALUES.map(({ icon: Icon, title, desc, color }) => (
          <ScrollRevealItem key={title}>
            <div className="glass-panel rounded-2xl p-5 h-full hover:border-amber-400/40 transition-colors">
              <Icon className={`w-7 h-7 ${color} mb-3`} />
              <h4 className="font-heading font-bold text-white text-base mb-2">{title}</h4>
              <p className="text-white/75 text-xs leading-relaxed">{desc}</p>
            </div>
          </ScrollRevealItem>
        ))}
      </ScrollRevealStagger>

      {team.length > 0 && (
        <ScrollReveal>
          <div className="flex items-center gap-2 mb-8">
            <Users className="w-5 h-5 text-emerald-400" />
            <h3 className="font-heading font-bold text-2xl text-white">Meet Our Team</h3>
          </div>
          <ScrollRevealStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.1}>
            {team.map((member) => (
              <ScrollRevealItem key={member.id}>
                <div className="glass-panel rounded-2xl overflow-hidden group">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="font-heading font-bold text-white">{member.name}</h4>
                    <p className="text-emerald-300 text-xs font-mono uppercase tracking-wider mt-0.5">{member.role}</p>
                  </div>
                </div>
              </ScrollRevealItem>
            ))}
          </ScrollRevealStagger>
        </ScrollReveal>
      )}
    </section>
  );
}
