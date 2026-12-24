import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CapsuleGraphic from './CapsuleGraphic';
import { PRODUCT_IMAGES } from '../data/productImages';

gsap.registerPlugin(ScrollTrigger);

const collagenProduct = PRODUCT_IMAGES['rv-nutrifood-01'];

function CapsuleBottleVisual() {
  return (
    <div className="capsule-filling-bottle relative w-[180px] sm:w-[205px] lg:w-[230px]">
      <img
        src={collagenProduct}
        alt="RV Nutrifoods Skin Radiance Collagen, orange flavour, 250 g"
        className="block h-auto w-full object-contain drop-shadow-[0_16px_24px_rgba(12,45,28,0.2)]"
        style={{ clipPath: 'inset(17% 0 0 0)' }}
        draggable="false"
      />
      <div className="absolute left-[7%] right-[7%] top-[15.5%] z-[2] h-[4%] overflow-hidden rounded-[50%] border border-[#B99A54]/80 bg-[#E8E6DD] shadow-[0_3px_8px_rgba(12,45,28,0.18)]">
        <div className="absolute inset-x-[10%] top-[18%] h-[56%] rounded-[50%] border border-[#78966B]/70 bg-[#123D27]" />
      </div>
      <img
        src={collagenProduct}
        alt=""
        aria-hidden="true"
        className="fill-product-lid absolute inset-0 z-[3] h-full w-full object-contain will-change-transform"
        style={{ clipPath: 'inset(0 0 82% 0)' }}
        draggable="false"
      />
    </div>
  );
}

export default function BottleFilling() {
  const sectionRef = useRef(null);
  const bottleRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Initial states
      gsap.set(bottleRef.current, { y: 40, scale: 0.94, opacity: 0.75 });
      gsap.set('.fill-glow', { opacity: 0, scale: 0.85 });
      gsap.set('.fill-step-text', { opacity: 0, y: 10 });
      gsap.set('.fill-step-1', { opacity: 1, y: 0 });
      gsap.set('.fill-cap-drop', { opacity: 0, y: -40, scale: 0.72 });
      gsap.set('.fill-product-lid', { y: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%',
          once: true,
        },
      });

      // 1. Bottle rises into center stage
      tl.to(bottleRef.current, { y: 0, scale: 1, opacity: 1, duration: 0.6, ease: 'power2.out' }, 0)
        // 2. The product lid opens for capsule filling
        .to('.fill-step-1', { opacity: 0, y: -10, duration: 0.28 }, 0.55)
        .to('.fill-step-2', { opacity: 1, y: 0, duration: 0.35 }, 0.65)
        .to('.fill-product-lid', { y: -32, duration: 0.4, ease: 'power2.out' }, 0.85)
        // 3. Capsules drop through the opening
        .to('.fill-step-2', { opacity: 0, y: -10, duration: 0.28 }, 1.25)
        .to('.fill-step-3', { opacity: 1, y: 0, duration: 0.35 }, 1.35)
        .to('.fill-cap-drop', { opacity: 1, duration: 0.1, stagger: 0.11 }, 1.45)
        .to(
          '.fill-cap-drop',
          {
            y: () => (bottleRef.current?.querySelector('.capsule-filling-bottle')?.offsetHeight || 360) * 0.25,
            duration: 0.65,
            stagger: 0.14,
            ease: 'power2.in',
          },
          1.5
        )
        .to('.fill-cap-drop', { opacity: 0, duration: 0.25, stagger: 0.08 }, 2.25)
        .to('.fill-glow', { opacity: 0.7, scale: 1.12, duration: 0.4 }, 1.55)
        .to('.fill-glow', { opacity: 0, scale: 1.35, duration: 0.45 }, 2.05)
        // 4. The lid closes for the final product view
        .to('.fill-step-3', { opacity: 0, y: -10, duration: 0.28 }, 2.45)
        .to('.fill-step-4', { opacity: 1, y: 0, duration: 0.35 }, 2.55)
        .to('.fill-product-lid', { y: 0, duration: 0.38, ease: 'power2.inOut' }, 2.6)
        .to(bottleRef.current, { scale: 1.04, rotate: 1, duration: 0.45, ease: 'power2.out' }, 2.95)
        .to(bottleRef.current, { scale: 1, rotate: 0, duration: 0.4, ease: 'power2.out' }, 3.4);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="capsule-filling-section relative min-h-[82svh] sm:min-h-[92svh] w-full flex flex-col items-center justify-center overflow-hidden bg-[#F7F6F0] py-16 sm:py-20 md:py-24"
    >
      {/* Warm apothecary spotlight */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 52%, rgba(255,255,255,0.92) 0%, rgba(247,246,240,0.97) 48%, rgba(185,154,84,0.12) 100%)',
        }}
      />

      {/* Header + Dynamic Step Status */}
      <div className="capsule-filling-heading relative z-20 text-center px-5 sm:px-8 mb-6 sm:mb-8 md:mb-10">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#78966B] mb-3 font-medium">
          Illustrative Product Sequence
        </p>
        <h2 className="font-display text-[clamp(2.1rem,4.6vw,4rem)] leading-none text-[#123D27]">
          A Closer Look at <span className="italic">Skin Radiance Collagen</span>
        </h2>

        {/* Dynamic Film Caption Indicator */}
        <div className="fill-step-indicator flex relative h-7 mt-4 sm:mt-5 items-center justify-center text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#292D28]/65">
          <span className="fill-step-text fill-step-1 absolute whitespace-nowrap">01 · The product comes into view</span>
          <span className="fill-step-text fill-step-2 absolute whitespace-nowrap">02 · Packaging opens for this visual sequence</span>
          <span className="fill-step-text fill-step-3 absolute whitespace-nowrap">03 · Capsule imagery is illustrative</span>
          <span className="fill-step-text fill-step-4 absolute whitespace-nowrap">04 · Orange-flavoured powder · 250 g</span>
        </div>
      </div>

      {/* Animated Bottle Filling Stage — natural height so cap never clips text */}
      <div className="capsule-filling-stage relative w-full max-w-[460px] flex items-end justify-center pt-16 sm:pt-24 pb-4">
        {/* Soft product spotlight */}
        <div
          className="fill-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] sm:w-[360px] sm:h-[360px] rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(185,154,84,0.28) 0%, rgba(120,150,107,0.12) 50%, rgba(255,255,255,0) 74%)',
          }}
        />

        {/* Product visual wrapper */}
        <div ref={bottleRef} className="relative flex flex-col items-center will-change-transform">
          <div className="relative">
            <CapsuleBottleVisual />
            <div className="pointer-events-none absolute inset-0">
              <div className="fill-cap-drop absolute left-[42%] top-[-8%] z-10">
                <CapsuleGraphic size="xs" fillColor="olive" rotation={-18} />
              </div>
              <div className="fill-cap-drop absolute left-[48%] top-[-8%] z-10">
                <CapsuleGraphic size="xs" fillColor="golden" rotation={14} />
              </div>
              <div className="fill-cap-drop absolute left-[54%] top-[-8%] z-10">
                <CapsuleGraphic size="xs" fillColor="deep" rotation={-8} />
              </div>
              <div className="fill-cap-drop absolute left-[46%] top-[-8%] z-10">
                <CapsuleGraphic size="xs" fillColor="olive" rotation={24} />
              </div>
            </div>
          </div>
          <div className="bottle-ground-shadow w-[68%] h-6 -mt-2 rounded-full" />
        </div>
      </div>

      <p className="sm:hidden text-center text-[11px] uppercase tracking-[0.14em] text-[#292D28]/60 px-6 mt-2">
        Illustrative capsule animation. Skin Radiance Collagen is a powder supplement.
      </p>
    </section>
  );
}
