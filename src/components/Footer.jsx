import React, { useState } from 'react';
import { ArrowUp, Check, Leaf, PackageCheck, ShieldCheck, Sparkles } from 'lucide-react';
import rvLogoLight from '../assets/rv-logo-light.png';
import { ROUTES } from '../routes';

const TRUST_PILLARS = [
  {
    icon: Leaf,
    title: 'Clear Ingredient Profiles',
    desc: 'Every active component listed transparently.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality-First Standards',
    desc: 'Thoughtfully crafted nutritional supplements.',
  },
  {
    icon: PackageCheck,
    title: 'Protected Packaging',
    desc: 'Sealed tubs & pouches for freshness.',
  },
  {
    icon: Sparkles,
    title: 'Dedicated Support',
    desc: 'Clear product & order guidance.',
  },
];

export default function Footer({
  onNavigateHome,
  onNavigatePath,
}) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const follow = (event, path) => {
    event.preventDefault();
    if (path === '/') {
      onNavigateHome('');
    } else if (path.startsWith('/#')) {
      onNavigateHome(path.slice(1));
    } else {
      onNavigatePath(path);
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#0B2F1D] text-[#F7F6F0] border-t border-[#B99A54]/25">
      {/* Top Trust / Value Strip */}
      <div className="border-b border-[#F7F6F0]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-10 lg:px-14 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {TRUST_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E2D6B6]/25 bg-[#123D27] text-[#E2D6B6]">
                  <Icon className="h-4 w-4" strokeWidth={1.7} />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#F7F6F0]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-[#F7F6F0]/65 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-10 lg:px-14 pt-14 sm:pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#F7F6F0]/12">
          {/* Brand + Newsletter Column */}
          <div className="md:col-span-5 space-y-6">
            <a
              href="/"
              onClick={(event) => follow(event, '/')}
              aria-label="RV Nutrifoods Home"
              className="inline-block"
            >
              <img src={rvLogoLight} alt="RV Nutrifoods" className="h-12 sm:h-14 w-auto object-contain" />
            </a>
            <p className="text-sm text-[#F7F6F0]/75 max-w-[360px] leading-relaxed font-light">
              RV Nutrifoods presents nutritional products with clear ingredient details, thoughtful formulations, and straightforward product information.
            </p>

            {/* Newsletter */}
            <div className="pt-2 max-w-[380px]">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#E2D6B6] mb-2.5 font-medium">
                Stay Informed
              </p>
              {subscribed ? (
                <div className="inline-flex items-center gap-2 rounded-full border border-[#78966B]/40 bg-[#123D27] px-4 py-2.5 text-xs text-[#F7F6F0]">
                  <Check className="h-3.5 w-3.5 text-[#E2D6B6]" />
                  <span>Thank you — your preference has been noted.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Email address for updates"
                    className="h-11 flex-1 min-w-0 rounded-full border border-[#F7F6F0]/20 bg-[#123D27]/70 px-4 text-xs text-[#F7F6F0] placeholder:text-[#F7F6F0]/45 focus:outline-none focus:border-[#E2D6B6]"
                  />
                  <button
                    type="submit"
                    className="h-11 shrink-0 rounded-full bg-[#E2D6B6] px-5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#0B2F1D] transition-colors hover:bg-[#F7F6F0] cursor-pointer"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Shop & Explore */}
          <div className="md:col-span-2">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#E2D6B6] mb-4 font-medium">
              Explore
            </p>
            <ul className="space-y-3 text-sm text-[#F7F6F0]/78">
              <li><a href="/" onClick={(event) => follow(event, '/')} className="transition-colors hover:text-[#E2D6B6]">Home</a></li>
              <li><a href={ROUTES.shop} onClick={(event) => follow(event, ROUTES.shop)} className="transition-colors hover:text-[#E2D6B6]">Shop All</a></li>
              <li><a href={ROUTES.botanicalProfiles} onClick={(event) => follow(event, ROUTES.botanicalProfiles)} className="transition-colors hover:text-[#E2D6B6]">Botanical Profiles</a></li>
              <li><a href={ROUTES.ourStory} onClick={(event) => follow(event, ROUTES.ourStory)} className="transition-colors hover:text-[#E2D6B6]">Our Story</a></li>
              <li><a href={ROUTES.categories} onClick={(event) => follow(event, ROUTES.categories)} className="transition-colors hover:text-[#E2D6B6]">Categories</a></li>
              <li><a href={ROUTES.wishlist} onClick={(event) => follow(event, ROUTES.wishlist)} className="transition-colors hover:text-[#E2D6B6]">Wishlist</a></li>
            </ul>
          </div>

          {/* Botanicals */}
          <div className="md:col-span-2">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#E2D6B6] mb-4 font-medium">
              Botanicals
            </p>
            <ul className="space-y-3 text-sm text-[#F7F6F0]/78">
              {['Tulsi', 'Ginger', 'Neem', 'Ashwagandha'].map((name) => (
                <li key={name}>
                  <a
                    href={ROUTES.botanicalProfiles}
                    onClick={(event) => follow(event, ROUTES.botanicalProfiles)}
                    className="transition-colors hover:text-[#E2D6B6]"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Policies */}
          <div className="md:col-span-3">
            <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#E2D6B6]">
              Customer Care &amp; Policies
            </p>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-3 text-sm text-[#F7F6F0]/78">
              {[
                ['Sign In', ROUTES.login],
                ['My Account', ROUTES.account],
                ['Contact Us', ROUTES.contact],
                ['Offers', ROUTES.offers],
                ['Privacy Policy', ROUTES.privacy],
                ['Terms & Conditions', ROUTES.terms],
                ['Shipping Policy', ROUTES.shipping],
                ['Returns & Refunds', ROUTES.returns],
              ].map(([label, path]) => (
                <li key={path}>
                  <a href={path} onClick={(event) => follow(event, path)} className="transition-colors hover:text-[#E2D6B6]">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright, Payment Methods & Back to Top */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-5 text-[11px] text-[#F7F6F0]/60">
          <p>&copy; {new Date().getFullYear()} RV Nutrifoods. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {['UPI', 'Cards', 'NetBanking', 'COD'].map((method) => (
              <span
                key={method}
                className="rounded-md border border-[#F7F6F0]/15 bg-[#123D27]/60 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-[#F7F6F0]/75"
              >
                {method}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#F7F6F0]/20 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#F7F6F0]/80 hover:border-[#E2D6B6] hover:text-[#E2D6B6] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3 w-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
