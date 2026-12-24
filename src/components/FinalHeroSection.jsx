import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2, HeartPulse, Sparkles } from 'lucide-react';
import collagenImg from '../assets/collagen-skin-radiance.png';
import creatineImg from '../assets/creatine-monohydrate.png';
import wellnessWomanImg from '../assets/wellness-woman.jpg';
import wellnessManImg from '../assets/wellness-man.jpg';

gsap.registerPlugin(ScrollTrigger);

const WELLNESS_PROFILES = [
  {
    id: 'women-wellness',
    badge: 'For Women · Daily Radiance',
    title: 'Skin Hydration, Glow & Daily Vitality',
    subtitle: 'Skin Radiance Collagen · Orange Flavour · 250 g',
    summary:
      'Crafted for women building an effortless morning ritual — supporting skin elasticity, hydration, hair, and nail strength.',
    points: [
      'Marine Collagen Peptides & Hyaluronic Acid',
      'Vitamin C & Biotin for daily nourishment',
      'Refreshing orange flavour in chilled water',
    ],
    humanImage: wellnessWomanImg,
    humanAlt: 'Woman enjoying a healthy morning drink in a bright kitchen',
    productImage: collagenImg,
    productAlt: 'RV Nutrifoods Skin Radiance Collagen tub',
    icon: Sparkles,
  },
  {
    id: 'men-wellness',
    badge: 'For Men · Strength & Recovery',
    title: 'Active Recovery, Power & Everyday Health',
    subtitle: 'Creatine Monohydrate · Unflavoured · 250 g',
    summary:
      'Designed for men focused on consistent training, muscle ATP recovery, and sustained daily physical & mental energy.',
    points: [
      'Pure micronized creatine monohydrate',
      'Supports strength output & post-workout recovery',
      'Unflavoured — mixes cleanly into any shake',
    ],
    humanImage: wellnessManImg,
    humanAlt: 'Fit man hydrating with a water bottle during fitness training',
    productImage: creatineImg,
    productAlt: 'RV Nutrifoods Creatine Monohydrate pouch',
    icon: HeartPulse,
  },
];

export default function FinalHeroSection({ onDiscover }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.health-showcase-stagger', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-10 lg:px-14 overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 50% 50%, #FBFAF6 0%, #F7F6F0 68%, #F3F0E7 100%)',
      }}
    >
      <div className="relative z-10 max-w-[1280px] mx-auto">
        {/* Section Header */}
        <div className="health-showcase-stagger text-center max-w-[740px] mx-auto mb-12 sm:mb-16">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#78966B] font-medium mb-4">
            Daily Wellness · Men &amp; Women
          </p>
          <h2 className="font-display text-[clamp(2.3rem,4.8vw,4.2rem)] leading-[1.02] text-[#123D27]">
            Built for Good Health, <span className="italic">Every Single Day.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#292D28]/74 font-light leading-relaxed">
            Whether supporting radiant skin and hydration or strength and active recovery, RV Nutrifoods fits naturally into both men&apos;s and women&apos;s daily health routines.
          </p>
        </div>

        {/* Two-Card Men & Women Real Human Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-10">
          {WELLNESS_PROFILES.map((profile) => {
            const Icon = profile.icon;
            return (
              <article
                key={profile.id}
                className="health-showcase-stagger group rounded-[2rem] border border-[#123D27]/12 bg-[#FBFAF6] overflow-hidden shadow-[0_22px_55px_rgba(18,61,39,0.08)] transition-all duration-500 hover:border-[#B99A54]/45 hover:shadow-[0_28px_65px_rgba(18,61,39,0.12)] flex flex-col"
              >
                {/* Real Human Lifestyle Photo + Product Overlay */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECE8DC]">
                  <img
                    src={profile.humanImage}
                    alt={profile.humanAlt}
                    draggable="false"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B2F1D]/45 via-transparent to-transparent pointer-events-none" />

                  <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-[#F7F6F0]/95 backdrop-blur-sm border border-[#123D27]/12 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#123D27] font-medium shadow-sm">
                    <Icon className="w-3.5 h-3.5 text-[#78966B]" />
                    <span>{profile.badge}</span>
                  </span>

                  {/* Floating RV Nutrifoods Product Card */}
                  <div className="absolute right-4 bottom-4 rounded-2xl bg-[#F7F6F0]/95 backdrop-blur-md border border-[#123D27]/12 p-2.5 shadow-[0_14px_30px_rgba(11,47,29,0.22)] transition-transform duration-500 group-hover:-translate-y-1">
                    <img
                      src={profile.productImage}
                      alt={profile.productAlt}
                      draggable="false"
                      className="h-20 sm:h-24 w-auto object-contain"
                    />
                  </div>
                </div>

                {/* Copy */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#78966B] font-medium">
                      {profile.subtitle}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl sm:text-3xl text-[#123D27] leading-snug">
                      {profile.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#292D28]/74 leading-relaxed font-light">
                      {profile.summary}
                    </p>
                  </div>

                  <ul className="mt-6 pt-5 border-t border-[#123D27]/10 space-y-2.5">
                    {profile.points.map((point) => (
                      <li key={point} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#123D27]/85">
                        <CheckCircle2 className="w-4 h-4 text-[#78966B] shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="health-showcase-stagger mt-12 text-center">
          <button
            type="button"
            onClick={onDiscover}
            className="group inline-flex items-center gap-3 px-8 sm:px-9 py-4 rounded-full bg-[#123D27] text-[#F7F6F0] text-[12px] uppercase tracking-[0.14em] font-medium hover:bg-[#0B2F1D] transition-all duration-300 shadow-[0_16px_38px_rgba(18,61,39,0.24)] cursor-pointer"
          >
            View Product Details
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
