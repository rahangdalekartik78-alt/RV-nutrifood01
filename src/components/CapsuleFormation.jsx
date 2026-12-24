import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Droplets, Dumbbell, Sun } from 'lucide-react';
import collagenImg from '../assets/collagen-skin-radiance.png';
import creatineImg from '../assets/creatine-monohydrate.png';

gsap.registerPlugin(ScrollTrigger);

const RITUALS = [
  {
    id: 'morning',
    step: '01',
    time: 'Morning Ritual',
    title: 'Stirred into Cold Water',
    product: 'Skin Radiance Collagen · 250 g',
    description:
      'Start the day by mixing one scoop of orange-flavoured marine collagen powder into a tall glass of chilled water.',
    icon: Sun,
    image: collagenImg,
    imageAlt: 'RV Nutrifoods Skin Radiance Collagen tub',
    accent: '#B99A54',
    bgTint: 'rgba(185, 154, 84, 0.10)',
    highlight: 'Orange flavour · Dissolves smoothly',
  },
  {
    id: 'workout',
    step: '02',
    time: 'Post-Workout',
    title: 'Added to Your Recovery Shake',
    product: 'Creatine Monohydrate · 250 g',
    description:
      'Blend unflavoured creatine monohydrate seamlessly into your post-training shake or water without altering the taste.',
    icon: Dumbbell,
    image: creatineImg,
    imageAlt: 'RV Nutrifoods Creatine Monohydrate pouch',
    accent: '#78966B',
    bgTint: 'rgba(120, 150, 107, 0.12)',
    highlight: 'Unflavoured · Clean daily scoop',
  },
  {
    id: 'hydration',
    step: '03',
    time: 'Afternoon Hydration',
    title: 'Consistent Daily Nourishment',
    product: 'Skin Radiance Collagen · Vitamin C & Biotin',
    description:
      'Make daily hydration work harder with marine collagen peptides, Hyaluronic Acid, Vitamin C, and Biotin in one simple habit.',
    icon: Droplets,
    image: collagenImg,
    imageAlt: 'RV Nutrifoods Skin Radiance Collagen for daily hydration',
    accent: '#123D27',
    bgTint: 'rgba(18, 61, 39, 0.08)',
    highlight: '4 listed actives · 250 g tub',
  },
];

export default function CapsuleFormation() {
  const sectionRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.usage-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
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

  useEffect(() => {
    if (isPaused) return undefined;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = window.setInterval(() => {
      setActiveIdx((curr) => (curr + 1) % RITUALS.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const current = RITUALS[activeIdx];

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full overflow-hidden bg-[#F7F6F0] py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-10 lg:px-14"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Heading */}
        <div className="usage-reveal text-center max-w-[680px] mx-auto mb-12 sm:mb-16">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#78966B] mb-3 font-medium">
            In Everyday Use
          </p>
          <h2 className="font-display text-[clamp(2.3rem,4.8vw,4.1rem)] leading-[1.02] text-[#123D27]">
            How It Fits <span className="italic">Your Daily Routine.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#292D28]/72 font-light">
            Simple, repeatable rituals designed around real mornings, workouts, and daily hydration.
          </p>
        </div>

        {/* Interactive 2-Column Ritual Stage */}
        <div className="usage-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Animated Scene + Product Visual */}
          <div className="lg:col-span-6">
            <div
              className="relative rounded-[2rem] border border-[#123D27]/12 bg-[#FBFAF6] p-6 sm:p-10 aspect-[4/3.6] flex items-center justify-center overflow-hidden shadow-[0_24px_60px_rgba(18,61,39,0.08)]"
              style={{
                background: `radial-gradient(circle at 50% 48%, #FFFFFF 0%, ${current.bgTint} 100%)`,
              }}
            >
              {/* Top-left floating ritual badge */}
              <div className="absolute left-5 top-5 z-20 inline-flex items-center gap-2 rounded-full bg-[#F7F6F0]/95 border border-[#123D27]/12 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#123D27] font-medium shadow-sm">
                <Clock className="w-3.5 h-3.5 text-[#78966B]" />
                <span>{current.time}</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 18, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -16, scale: 0.95 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 flex items-center justify-center gap-5 sm:gap-8 w-full"
                >
                  {/* Animated Drink / Shaker Lifestyle Illustration */}
                  <motion.div
                    animate={{ y: [0, -7, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="hidden sm:flex flex-col items-center"
                  >
                    <div className="relative w-24 h-36 rounded-b-3xl rounded-t-lg border-2 border-[#123D27]/20 bg-white/75 backdrop-blur-sm overflow-hidden shadow-[0_14px_30px_rgba(18,61,39,0.08)]">
                      {/* Animated liquid fill */}
                      <motion.div
                        initial={{ height: '30%' }}
                        animate={{ height: current.id === 'workout' ? '68%' : '76%' }}
                        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute bottom-0 inset-x-0 rounded-b-[20px]"
                        style={{
                          background:
                            current.id === 'workout'
                              ? 'linear-gradient(180deg, rgba(120,150,107,0.35) 0%, rgba(18,61,39,0.55) 100%)'
                              : 'linear-gradient(180deg, rgba(242,166,73,0.45) 0%, rgba(217,123,41,0.72) 100%)',
                        }}
                      />
                      {/* Gentle rising bubbles */}
                      <motion.span
                        animate={{ y: [24, -18], opacity: [0, 0.85, 0] }}
                        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
                        className="absolute bottom-4 left-6 w-2 h-2 rounded-full bg-white/70"
                      />
                      <motion.span
                        animate={{ y: [20, -24], opacity: [0, 0.75, 0] }}
                        transition={{ duration: 2.9, delay: 0.7, repeat: Infinity, ease: 'easeOut' }}
                        className="absolute bottom-3 right-6 w-1.5 h-1.5 rounded-full bg-white/70"
                      />
                    </div>
                    <span className="mt-2.5 text-[10px] uppercase tracking-[0.14em] text-[#292D28]/60">
                      {current.id === 'workout' ? '250 ml Shake' : '200 ml Chilled Water'}
                    </span>
                  </motion.div>

                  {/* Actual RV Nutrifoods Product */}
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 5, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="flex flex-col items-center"
                  >
                    <img
                      src={current.image}
                      alt={current.imageAlt}
                      className="h-[190px] sm:h-[235px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(18,61,39,0.18)]"
                      draggable="false"
                    />
                    <div className="bottle-ground-shadow w-32 h-5 -mt-1 rounded-full" />
                  </motion.div>
                </motion.div>
              </AnimatePresence>

              {/* Bottom highlight pill */}
              <div className="absolute bottom-5 inset-x-0 flex justify-center z-20">
                <span className="rounded-full bg-white/90 border border-[#123D27]/12 px-4 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#123D27] shadow-sm">
                  {current.highlight}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Interactive Ritual Steps */}
          <div className="lg:col-span-6 space-y-4">
            {RITUALS.map((ritual, idx) => {
              const Icon = ritual.icon;
              const isActive = idx === activeIdx;

              return (
                <button
                  key={ritual.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={isActive}
                  className={`w-full text-left rounded-2xl border p-5 sm:p-6 transition-all duration-400 cursor-pointer ${
                    isActive
                      ? 'border-[#123D27]/28 bg-[#FBFAF6] shadow-[0_16px_40px_rgba(18,61,39,0.08)]'
                      : 'border-[#123D27]/10 bg-white/45 hover:bg-white/80 hover:border-[#123D27]/20'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isActive
                          ? 'bg-[#123D27] border-[#123D27] text-[#F7F6F0]'
                          : 'bg-[#F3F0E7] border-[#123D27]/12 text-[#123D27]'
                      }`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.7} />
                    </span>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] uppercase tracking-[0.16em] text-[#78966B] font-medium">
                          {ritual.step} · {ritual.time}
                        </span>
                        <span className="text-[11px] text-[#292D28]/55 truncate">
                          {ritual.product}
                        </span>
                      </div>
                      <h3 className="mt-1 font-display text-2xl sm:text-[1.7rem] text-[#123D27] leading-snug">
                        {ritual.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#292D28]/74 leading-relaxed font-light">
                        {ritual.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
