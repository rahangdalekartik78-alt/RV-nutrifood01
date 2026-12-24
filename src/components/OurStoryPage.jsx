import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../routes';
import tulsiImg from '../assets/tulsi.jpg';
import gingerImg from '../assets/ginger.jpg';
import neemImg from '../assets/neem.jpg';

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

export default function OurStoryPage() {
  return (
    <main className="min-h-screen bg-[#F7F6F0] pt-24 sm:pt-32 pb-16 sm:pb-24 lg:pb-28 px-4 sm:px-8 md:px-10 lg:px-14 overflow-hidden">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Text */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#78966B] font-medium mb-4">
              Our Story & Approach
            </p>
            <h1 className="font-display text-[clamp(2.5rem,4.6vw,4.1rem)] leading-[1.0] text-[#123D27]">
              Thoughtful Nutrition.
              <br />
              <span className="italic">Clear in Every Detail.</span>
            </h1>
            <p className="mt-6 text-base text-[#292D28]/76 leading-relaxed">
              RV Nutrifoods presents nutritional products with clear ingredient information and a considered, nature-inspired point of view.
            </p>

            <div className="mt-10 space-y-7 border-t border-[#123D27]/12 pt-8">
              {PILLARS.map((item) => (
                <div key={item.num} className="flex gap-5">
                  <span className="font-mono-tech text-[11px] text-[#78966B] pt-1 shrink-0">
                    {item.num}
                  </span>
                  <div>
                    <h2 className="font-display text-2xl text-[#123D27] leading-snug">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-sm text-[#292D28]/72 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to={ROUTES.shop}
                className="inline-flex items-center gap-2 rounded-full bg-[#123D27] px-6 py-3 text-xs uppercase tracking-[0.12em] font-medium text-[#F7F6F0] hover:bg-[#0B2F1D] transition-colors"
              >
                <span>Shop Products</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to={ROUTES.botanicalProfiles}
                className="inline-flex items-center gap-2 rounded-full border border-[#123D27]/25 px-6 py-3 text-xs uppercase tracking-[0.12em] font-medium text-[#123D27] hover:bg-white/60 transition-colors"
              >
                <span>Botanical Profiles</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Overlapping Editorial Imagery */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative"
          >
            <div className="grid grid-cols-12 gap-3 sm:gap-4 items-center">
              <div className="col-span-7">
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(18,61,39,0.12)] aspect-[4/5] bg-[#ECE8DC]">
                  <img
                    src={tulsiImg}
                    alt="Tulsi — Ocimum tenuiflorum"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="col-span-5 space-y-3 sm:space-y-4 pt-6 sm:pt-10">
                <div className="rounded-2xl overflow-hidden shadow-[0_18px_40px_rgba(18,61,39,0.1)] aspect-square bg-[#ECE8DC]">
                  <img
                    src={gingerImg}
                    alt="Ginger — Zingiber officinale"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-[0_18px_40px_rgba(18,61,39,0.1)] aspect-[4/3] bg-[#ECE8DC]">
                  <img
                    src={neemImg}
                    alt="Neem — Azadirachta indica"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
