import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import collagenImg from '../assets/collagen-skin-radiance.png';
import creatineImg from '../assets/creatine-monohydrate.png';
import tulsiImg from '../assets/tulsi.jpg';
import gingerImg from '../assets/ginger.jpg';
import neemImg from '../assets/neem.jpg';
import ashwagandhaImg from '../assets/ashwagandha-root.png';

const DEMO_TESTIMONIALS = [
  {
    id: 'demo-1',
    name: 'Aarav M.',
    role: 'Morning Routine · Demo Entry',
    product: 'Skin Radiance Collagen',
    quote:
      'Mixing one scoop into cold water each morning has become an effortless part of my daily skincare ritual.',
    image: collagenImg,
    imageAlt: 'RV Nutrifoods Skin Radiance Collagen tub',
    objectFit: 'contain',
  },
  {
    id: 'demo-2',
    name: 'Meera K.',
    role: 'Wellness Enthusiast · Demo Entry',
    product: 'Botanical Study · Tulsi',
    quote:
      'Appreciate how clearly every ingredient is listed without unnecessary fillers or confusing claims.',
    image: tulsiImg,
    imageAlt: 'Tulsi leaves botanical study',
    objectFit: 'cover',
  },
  {
    id: 'demo-3',
    name: 'Rohan S.',
    role: 'Strength Training · Demo Entry',
    product: 'Creatine Monohydrate',
    quote:
      'Unflavoured and easy to dissolve in my post-workout shake — clean, straightforward daily nutrition.',
    image: creatineImg,
    imageAlt: 'RV Nutrifoods Creatine Monohydrate pouch',
    objectFit: 'contain',
  },
  {
    id: 'demo-4',
    name: 'Ananya D.',
    role: 'Daily Hydration · Demo Entry',
    product: 'Botanical Study · Ginger',
    quote:
      'The light orange flavour makes staying consistent every day feel refreshing rather than a chore.',
    image: gingerImg,
    imageAlt: 'Ginger rhizome botanical study',
    objectFit: 'cover',
  },
  {
    id: 'demo-5',
    name: 'Vikram P.',
    role: 'Active Lifestyle · Demo Entry',
    product: 'Botanical Study · Neem',
    quote:
      'Thoughtful packaging, transparent labelling, and a calm, nature-first approach to everyday wellness.',
    image: neemImg,
    imageAlt: 'Neem foliage botanical study',
    objectFit: 'cover',
  },
  {
    id: 'demo-6',
    name: 'Neha R.',
    role: 'Evening Wind-Down · Demo Entry',
    product: 'Botanical Study · Ashwagandha',
    quote:
      'Love the clean ingredient profile and the steady focus on quality over loud marketing.',
    image: ashwagandhaImg,
    imageAlt: 'Ashwagandha root botanical study',
    objectFit: 'cover',
  },
];

function getCircularOffset(index, pos, total) {
  let diff = index - pos;
  const half = total / 2;
  while (diff > half) diff -= total;
  while (diff < -half) diff += total;
  return diff;
}

function getResponsiveStepX(width) {
  if (width < 640) return 270;
  if (width < 1024) return 295;
  return 350;
}

export default function CustomerCarousel() {
  const total = DEMO_TESTIMONIALS.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const posRef = useRef(0);
  const targetOffsetRef = useRef(0);
  const isPausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartPosRef = useRef(0);
  const didDragRef = useRef(false);
  const stepXRef = useRef(
    typeof window !== 'undefined' ? getResponsiveStepX(window.innerWidth) : 350
  );
  const activeIndexRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(mq.matches);
    updateMotion();
    mq.addEventListener('change', updateMotion);

    const handleResize = () => {
      stepXRef.current = getResponsiveStepX(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      mq.removeEventListener('change', updateMotion);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    let speedMultiplier = 1;

    const frame = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const targetSpeed = reducedMotion || isPausedRef.current || isDraggingRef.current ? 0 : 1;
      speedMultiplier += (targetSpeed - speedMultiplier) * 0.08;

      // Continuous steady horizontal scroll (~0.28 cards/sec)
      posRef.current = (posRef.current + dt * 0.28 * speedMultiplier + total) % total;

      // Smoothly consume any button/wheel/dot nudge
      if (Math.abs(targetOffsetRef.current) > 0.001) {
        const step = targetOffsetRef.current * 0.12;
        posRef.current = (posRef.current + step + total) % total;
        targetOffsetRef.current -= step;
      } else {
        targetOffsetRef.current = 0;
      }

      const pos = posRef.current;
      const stepX = stepXRef.current;
      const isMobile = stepX <= 270;
      const maxVisible = isMobile ? 1.45 : 2.55;

      DEMO_TESTIMONIALS.forEach((_, idx) => {
        const el = cardRefs.current[idx];
        if (!el) return;

        const offset = getCircularOffset(idx, pos, total);
        const absOffset = Math.abs(offset);

        // Smooth continuous scale: 1.0 at center -> 0.84 at +-1 -> 0.68 at +-2
        const scale = Math.max(0.66, 1 - absOffset * 0.16);
        const translateX = offset * stepX;

        // Smooth continuous opacity fade at outer edges
        let opacity = 0;
        if (absOffset < maxVisible) {
          if (absOffset <= 1) {
            opacity = isMobile ? 1 - absOffset * 0.45 : 1 - absOffset * 0.16;
          } else {
            const t = (absOffset - 1) / (maxVisible - 1);
            opacity = (isMobile ? 0.55 : 0.84) * (1 - t);
          }
        }

        const zIndex = Math.max(1, Math.round(30 - absOffset * 10));
        const isCenter = absOffset < 0.45;

        el.style.transform = `translate3d(${translateX.toFixed(2)}px, 0, 0) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.pointerEvents = absOffset < (isMobile ? 1.2 : 2.2) ? 'auto' : 'none';
        el.style.borderColor = isCenter ? 'rgba(18, 61, 39, 0.22)' : '#E5DDCC';
        el.style.boxShadow = isCenter
          ? '0 24px 55px rgba(18, 61, 39, 0.12)'
          : '0 12px 30px rgba(18, 61, 39, 0.06)';
      });

      const nearest = ((Math.round(pos) % total) + total) % total;
      if (nearest !== activeIndexRef.current) {
        activeIndexRef.current = nearest;
        setActiveIndex(nearest);
      }

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => window.cancelAnimationFrame(rafId);
  }, [reducedMotion, total]);

  const nudgeBy = useCallback((delta) => {
    targetOffsetRef.current += delta;
  }, []);

  const goToIndex = useCallback(
    (idx) => {
      const diff = getCircularOffset(idx, posRef.current, total);
      targetOffsetRef.current = diff;
    },
    [total]
  );

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;

    const onWheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 4) return;
      e.preventDefault();
      posRef.current = (posRef.current + e.deltaX / stepXRef.current + total) % total;
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [total]);

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartPosRef.current = posRef.current;
    targetOffsetRef.current = 0;
    didDragRef.current = false;
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 6) didDragRef.current = true;
    posRef.current = (dragStartPosRef.current - dx / stepXRef.current + total) % total;
  };

  const handlePointerEnd = () => {
    isDraggingRef.current = false;
  };

  return (
    <section
      aria-label="Customer Perspectives Carousel"
      className="relative w-full overflow-hidden bg-[#F7F6F0] py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle studio light pool */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, rgba(255,255,255,0.92) 0%, rgba(247,246,240,0.98) 56%, rgba(185,154,84,0.08) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8">
        {/* Header */}
        <div className="mx-auto max-w-[660px] text-center">
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#78966B]">
            Community &amp; Perspectives
          </p>
          <h2 className="font-display text-[clamp(2.2rem,4.6vw,3.9rem)] leading-[1.02] text-[#123D27]">
            Everyday Rituals, <span className="italic">Thoughtfully Shared.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base font-light text-[#292D28]/70">
            Illustrative preview cards — verified customer reviews will be published here.
          </p>
        </div>

        {/* Continuous Horizontal Carousel Track */}
        <div
          ref={trackRef}
          onMouseEnter={() => {
            isPausedRef.current = true;
          }}
          onMouseLeave={() => {
            isPausedRef.current = false;
            handlePointerEnd();
          }}
          onFocusCapture={() => {
            isPausedRef.current = true;
          }}
          onBlurCapture={() => {
            isPausedRef.current = false;
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className="relative mt-12 sm:mt-14 h-[410px] sm:h-[445px] lg:h-[465px] w-full flex items-center justify-center select-none touch-pan-y cursor-grab active:cursor-grabbing"
        >
          {DEMO_TESTIMONIALS.map((item, idx) => (
            <article
              key={item.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onClick={() => {
                if (!didDragRef.current && idx !== activeIndex) goToIndex(idx);
              }}
              aria-hidden={idx !== activeIndex}
              className="absolute w-[280px] sm:w-[320px] lg:w-[360px] rounded-[2rem] border border-[#E5DDCC] bg-[#FBFAF6] overflow-hidden will-change-transform cursor-pointer"
            >
              {/* Card Visual */}
              <div className="relative h-[190px] sm:h-[215px] w-full overflow-hidden bg-[#F3F0E7] flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  draggable="false"
                  className={`h-full w-full ${
                    item.objectFit === 'contain' ? 'object-contain p-5' : 'object-cover'
                  }`}
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#F7F6F0]/90 backdrop-blur-sm border border-[#123D27]/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#123D27]">
                  {item.product}
                </span>
              </div>

              {/* Card Copy */}
              <div className="p-6 sm:p-7">
                <Quote className="w-5 h-5 text-[#B99A54]/70 mb-3" strokeWidth={1.6} />
                <p className="font-display text-xl sm:text-[1.35rem] leading-snug text-[#123D27]">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="mt-5 pt-4 border-t border-[#123D27]/10 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-[#123D27]">{item.name}</p>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#78966B]">
                      {item.role}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Circular Navigation Buttons */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => nudgeBy(-1)}
            aria-label="Previous testimonial"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#123D27]/18 bg-white text-[#123D27] shadow-sm transition-all duration-300 hover:bg-[#F3F0E7] hover:scale-105 active:scale-95 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-1.5 px-2" aria-label="Carousel progress">
            {DEMO_TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => goToIndex(idx)}
                aria-label={`Go to testimonial ${idx + 1}`}
                aria-current={idx === activeIndex ? 'true' : undefined}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex
                    ? 'w-6 bg-[#123D27]'
                    : 'w-1.5 bg-[#123D27]/22 hover:bg-[#123D27]/45'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => nudgeBy(1)}
            aria-label="Next testimonial"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#123D27] text-[#F7F6F0] shadow-[0_10px_24px_rgba(18,61,39,0.22)] transition-all duration-300 hover:bg-[#0B2F1D] hover:scale-105 active:scale-95 cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
