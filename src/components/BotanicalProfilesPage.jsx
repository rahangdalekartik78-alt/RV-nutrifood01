import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';
import { INGREDIENTS } from '../data/products';
import { ROUTES } from '../routes';
import tulsiImg from '../assets/tulsi.jpg';
import gingerImg from '../assets/ginger.jpg';
import neemImg from '../assets/neem.jpg';
import ashwagandhaImg from '../assets/ashwagandha-root.png';

const IMAGE_MAP = {
  tulsi: tulsiImg,
  ginger: gingerImg,
  neem: neemImg,
  ashwagandha: ashwagandhaImg,
};

export default function BotanicalProfilesPage() {
  const [selectedId, setSelectedId] = useState('all');

  const visibleIngredients =
    selectedId === 'all'
      ? INGREDIENTS
      : INGREDIENTS.filter((item) => item.id === selectedId);

  return (
    <main className="min-h-screen bg-[#F7F6F0] pt-24 sm:pt-32 pb-16 sm:pb-24 lg:pb-28 px-4 sm:px-8 md:px-10 lg:px-14">
      <div className="max-w-[1280px] mx-auto">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[740px] pb-10 border-b border-[#123D27]/12"
        >
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#78966B] font-medium mb-3">
            Botanical Profiles
          </p>
          <h1 className="font-display text-[clamp(2.6rem,5.2vw,4.5rem)] leading-[0.98] text-[#123D27]">
            Four Signature <span className="italic">Botanicals.</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#292D28]/76 leading-relaxed font-light">
            Explore the traditional botanicals featured in our visual studies — documented by species, plant part, and natural character.
          </p>

          {/* Filter Pills */}
          <div className="mt-7 sm:mt-8 flex flex-wrap gap-2 sm:gap-2.5" role="group" aria-label="Filter botanicals">
            <button
              type="button"
              onClick={() => setSelectedId('all')}
              className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.12em] font-medium transition-colors cursor-pointer ${
                selectedId === 'all'
                  ? 'bg-[#123D27] text-[#F7F6F0]'
                  : 'bg-[#F3F0E7] text-[#123D27] border border-[#123D27]/15 hover:border-[#123D27]/35'
              }`}
            >
              All ({INGREDIENTS.length})
            </button>
            {INGREDIENTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.12em] font-medium transition-colors cursor-pointer ${
                  selectedId === item.id
                    ? 'bg-[#123D27] text-[#F7F6F0]'
                    : 'bg-[#F3F0E7] text-[#123D27] border border-[#123D27]/15 hover:border-[#123D27]/35'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Botanical Cards Grid */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
          {visibleIngredients.map((item, idx) => (
            <motion.article
              key={item.id}
              id={item.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group rounded-3xl overflow-hidden border border-[#123D27]/12 bg-white/65 shadow-[0_18px_45px_rgba(18,61,39,0.06)] flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#ECE8DC]">
                <img
                  src={IMAGE_MAP[item.id]}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-[#F7F6F0]/92 backdrop-blur-sm px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] text-[#123D27] font-medium border border-[#123D27]/10">
                  <span className="font-mono-tech text-[#78966B]">{item.index}</span>
                  <span>{item.originTag}</span>
                </div>
              </div>

              <div className="p-5 sm:p-7 lg:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs italic text-[#78966B] font-medium mb-1">
                    {item.botanicalName}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl text-[#123D27] leading-tight">
                    {item.name}
                  </h2>
                  <p className="mt-1 text-sm uppercase tracking-[0.14em] text-[#B99A54] font-medium">
                    {item.headline}
                  </p>
                  <p className="mt-4 text-sm sm:text-base text-[#292D28]/78 leading-relaxed">
                    {item.shortDesc}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#123D27]/10 flex items-center gap-2.5 text-xs text-[#123D27]/75">
                  <Leaf className="w-4 h-4 text-[#78966B] shrink-0" />
                  <span>{item.note}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 sm:mt-16 rounded-3xl bg-[#F3F0E7] border border-[#B99A54]/25 p-6 sm:p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#78966B] font-medium mb-2">
              Formulation & Products
            </p>
            <h2 className="font-display text-2xl sm:text-3xl text-[#123D27]">
              Explore our current nutritional lineup
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to={ROUTES.shop}
              className="inline-flex items-center gap-2 rounded-full bg-[#123D27] px-6 py-3 text-xs uppercase tracking-[0.12em] font-medium text-[#F7F6F0] hover:bg-[#0B2F1D] transition-colors"
            >
              <span>Browse Shop</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to={ROUTES.ourStory}
              className="inline-flex items-center gap-2 rounded-full border border-[#123D27]/25 px-6 py-3 text-xs uppercase tracking-[0.12em] font-medium text-[#123D27] hover:bg-white/60 transition-colors"
            >
              <span>Our Story</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
