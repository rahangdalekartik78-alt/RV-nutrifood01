import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import tulsiImg from '../assets/tulsi.jpg';
import gingerImg from '../assets/ginger.jpg';
import neemImg from '../assets/neem.jpg';

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    num: '01',
    title: 'A clearly listed formula',
    text: 'The current product information lists marine collagen peptides, Vitamin C, Hyaluronic Acid, and Biotin.',
  },
  {
    num: '02',
    title: 'A convenient powder format',
    text: 'Skin Radiance Collagen is an orange-flavoured powder presented in a 250 g tub.',
  },
  {
    num: '03',
    title: 'Product details, made clear',
    text: 'Format, flavour, and pack size are shown alongside the listed ingredients. Details still awaiting confirmation are identified.',
  },
];

export default function BrandStorySection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.story-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });

      gsap.from('.story-img-reveal', {
        y: 28,
        scale: 0.96,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.story-gallery',
          start: 'top 78%',
          once: true,
        },
      });

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        gsap.to('.story-parallax-left', {
          y: -16,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.4,
          },
        });
        gsap.to('.story-parallax-right', {
          y: 16,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.4,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative py-20 sm:py-28 lg:py-32 px-5 sm:px-8 md:px-10 lg:px-14 bg-[#F7F6F0] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Text */}
          <div className="lg:col-span-5">
            <p className="story-stagger text-[11px] uppercase tracking-[0.22em] text-[#78966B] font-medium mb-4">
              Our Approach
            </p>
            <h2 className="story-stagger font-display text-[clamp(2.5rem,4.6vw,4.1rem)] leading-[1.0] text-[#123D27]">
              Thoughtful Nutrition.
              <br />
              <span className="italic">Clear in Every Detail.</span>
            </h2>
            <p className="story-stagger mt-6 text-base text-[#292D28]/76 leading-relaxed">
              RV Nutrifoods presents nutritional products with clear ingredient information and a considered, nature-inspired point of view.
            </p>

            <div className="mt-10 space-y-7 border-t border-[#123D27]/12 pt-8">
              {PILLARS.map((item) => (
                <div key={item.num} className="story-stagger flex gap-5">
                  <span className="font-mono-tech text-[11px] text-[#78966B] pt-1 shrink-0">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl text-[#123D27] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#292D28]/72 leading-relaxed mt-1">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Asymmetric Editorial Botanical Gallery */}
          <div className="story-gallery lg:col-span-7 grid grid-cols-12 gap-4 sm:gap-5 items-end">
            <div className="story-img-reveal story-parallax-left col-span-7 aspect-[4/4.9] rounded-[2rem] overflow-hidden shadow-[0_24px_60px_rgba(18,61,39,0.12)]">
              <img
                src={tulsiImg}
                alt="Tulsi leaves, botanical study"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
              />
            </div>

            <div className="story-parallax-right col-span-5 flex flex-col gap-4 sm:gap-5">
              <div className="story-img-reveal aspect-[4/3.6] rounded-[1.75rem] overflow-hidden shadow-[0_20px_50px_rgba(18,61,39,0.1)]">
                <img
                  src={gingerImg}
                  alt="Ginger rhizome, botanical detail"
                  className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-700"
                />
              </div>

              <div className="story-img-reveal aspect-[4/4.1] rounded-[1.75rem] overflow-hidden shadow-[0_20px_50px_rgba(18,61,39,0.1)]">
                <img
                  src={neemImg}
                  alt="Neem leaves, botanical detail"
                  className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
