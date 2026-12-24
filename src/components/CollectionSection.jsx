import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Heart, Plus, Search } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/productService';
import ProductVisual from './ProductVisual';

gsap.registerPlugin(ScrollTrigger);

export default function CollectionSection({
  onAddToCart,
  onViewDetail,
  onToggleWishlist,
  wishlistIds = [],
  headingLevel = 'h2',
  categoryFilter,
  productList,
  showBrowseControls = false,
  repeatFeatured = true,
  title = 'Thoughtfully Crafted Nutrition.',
  eyebrow = 'The RV Collection',
}) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [justAddedId, setJustAddedId] = useState(null);
  const [query, setQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('featured');
  const sectionRef = useRef(null);
  const SectionHeading = headingLevel;
  const productsWithFeaturedRepeat = productList || (repeatFeatured ? [...PRODUCTS, PRODUCTS[0]] : PRODUCTS);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.col-header-stagger', {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();
    const category = categoryFilter || activeCategory;
    const matches = productsWithFeaturedRepeat.filter((product) => {
      const matchesCategory = category === 'all' || product.categories.includes(category);
      const matchesQuery = !search || [
        product.name,
        product.subtitle,
        product.description,
        product.categoryLabel,
        ...(product.ingredients || []),
      ].some((value) => value.toLowerCase().includes(search));
      return matchesCategory && matchesQuery;
    });
    return [...matches].sort((a, b) => {
      if (sortOrder === 'price-asc') return (a.price ?? Infinity) - (b.price ?? Infinity);
      if (sortOrder === 'price-desc') return (b.price ?? -Infinity) - (a.price ?? -Infinity);
      return 0;
    });
  }, [activeCategory, categoryFilter, productsWithFeaturedRepeat, query, sortOrder]);

  const handleAdd = (product) => {
    if (product.isDemo || product.price == null || product.stock === 0) return;
    if (!onAddToCart(product, 1)) return;
    setJustAddedId(product.id);
    setTimeout(() => setJustAddedId(null), 1500);
  };

  return (
    <section
      id="collection"
      ref={sectionRef}
      className="relative bg-[#F7F6F0] px-5 py-20 sm:px-8 sm:py-28 md:px-10 lg:px-14 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col justify-between gap-6 border-b border-[#123D27]/12 pb-10 md:flex-row md:items-end">
          <div className="max-w-[680px]">
            <p className="col-header-stagger mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#78966B]">
              {eyebrow}
            </p>
            <SectionHeading className="col-header-stagger font-display text-[clamp(2.5rem,4.8vw,4.1rem)] leading-[0.98] text-[#123D27]">
              {title}
            </SectionHeading>
            <p className="col-header-stagger mt-3 text-base font-light leading-relaxed text-[#292D28]/72">
              Explore our thoughtfully developed nutritional supplements, created to complement your everyday wellness routine.
            </p>
          </div>

          <div className="col-header-stagger flex flex-wrap items-center gap-2">
            {!categoryFilter && CATEGORIES.map((category) => {
              const active = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={active}
                  className={`min-h-10 rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.12em] transition-all duration-300 ${
                    active
                      ? 'bg-[#123D27] text-[#F7F6F0] shadow-[0_8px_22px_rgba(18,61,39,0.2)]'
                      : 'bg-[#F3F0E7] text-[#292D28]/75 hover:bg-[#EEE8DA] hover:text-[#123D27]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {showBrowseControls && (
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="flex min-h-11 items-center gap-2 rounded-full border border-[#123D27]/15 bg-white/55 px-4 sm:w-[360px]">
              <Search className="h-4 w-4 shrink-0 text-[#78966B]" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products"
                aria-label="Search products"
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#292D28]/45"
              />
            </label>
            <label className="flex items-center gap-2 text-xs uppercase tracking-[0.1em] text-[#292D28]/65">
              Sort by
              <select
                value={sortOrder}
                onChange={(event) => setSortOrder(event.target.value)}
                aria-label="Sort products"
                className="min-h-11 rounded-full border border-[#123D27]/15 bg-[#FBFAF6] px-4 text-xs normal-case tracking-normal text-[#123D27]"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
              </select>
            </label>
          </div>
        )}

        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((product, index) => {
              const added = justAddedId === product.id;
              const canPurchase = !product.isDemo && product.price != null && product.stock !== 0;
              const isWishlisted = wishlistIds.includes(product.id);

              return (
                <motion.article
                  key={`${product.id}-${index}`}
                  layout
                  initial={{ opacity: 0, y: 22, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex w-full flex-col overflow-hidden rounded-[1.75rem] border border-[#E5DDCC] bg-[#FBFAF6] transition-all duration-500 hover:border-[#B99A54]/45 hover:shadow-[0_24px_60px_rgba(18,61,39,0.09)]"
                >
                  <div className="relative flex aspect-[4/4.2] items-center justify-center overflow-hidden bg-[#F3F0E7] p-8">
                    <button
                      type="button"
                      onClick={() => onViewDetail(product)}
                      aria-label={`View ${product.name} product details`}
                      className="absolute inset-0 z-0 flex cursor-pointer items-center justify-center p-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#123D27]"
                    >
                      <div className="flex h-full w-full items-center justify-center transition-transform duration-700 ease-out group-hover:-translate-y-1">
                        <ProductVisual
                          product={product}
                          size="md"
                          className={product.shopOnly ? 'h-[300px]' : ''}
                        />
                      </div>
                    </button>
                    {onToggleWishlist && (
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(product.id)}
                        aria-label={`${isWishlisted ? 'Remove from' : 'Add to'} wishlist: ${product.name}`}
                        aria-pressed={isWishlisted}
                        className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#123D27]/12 bg-[#F7F6F0]/90 text-[#123D27] transition-colors hover:bg-white"
                      >
                        <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-[#123D27]' : ''}`} />
                      </button>
                    )}
                    {(product.isDemo || product.shopOnly) && (
                      <span className="absolute left-5 top-5 z-10 rounded-full bg-[#123D27] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#F7F6F0]">
                        {product.isDemo ? 'Concept Preview' : product.isPreviewPrice ? 'Preview Product' : 'Shop Only'}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#78966B]">
                        {product.categoryLabel}
                      </p>
                      <div className="mt-1 flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-2xl leading-tight text-[#123D27] sm:text-[1.7rem]">
                          {product.name}
                        </h3>
                        {product.price !== null && (
                          <span className="shrink-0 text-right text-sm font-medium text-[#123D27]">
                            ₹{product.price.toLocaleString('en-IN')}
                            {product.isPreviewPrice && <span className="block text-[9px] font-normal uppercase tracking-wider text-[#78966B]">Preview price</span>}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-[11px] uppercase tracking-[0.12em] text-[#292D28]/55">
                        {product.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#292D28]/72">
                        {product.description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-col gap-2 border-t border-[#123D27]/10 pt-5">
                      {canPurchase && (
                        <button
                          type="button"
                          onClick={() => handleAdd(product)}
                          className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors ${
                            added
                              ? 'bg-[#78966B] text-[#F7F6F0]'
                              : 'bg-[#123D27] text-[#F7F6F0] hover:bg-[#0B2F1D]'
                          }`}
                        >
                          {added ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                          {added ? 'Added to Cart' : 'Add to Cart'}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onViewDetail(product)}
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#123D27]/25 px-5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#123D27] transition-colors hover:bg-[#123D27]/6"
                      >
                        View Product
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
          {!filtered.length && (
            <p className="col-span-full py-10 text-center text-sm text-[#292D28]/60">No products match your search.</p>
          )}
        </div>
      </div>
    </section>
  );
}
