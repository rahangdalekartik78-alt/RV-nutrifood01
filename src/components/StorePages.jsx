import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, ShoppingBag } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/productService';
import ProductVisual from './ProductVisual';
import { ROUTES } from '../routes';

const pageClass = 'min-h-[65vh] bg-[#F7F6F0] px-5 py-28 text-[#292D28] sm:px-8 md:px-10 lg:px-14';
const buttonClass = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#123D27] px-5 text-xs font-medium uppercase tracking-[0.12em] text-[#F7F6F0] transition-colors hover:bg-[#0B2F1D]';

export function CartPage({ items, onUpdateQty, onRemove }) {
  const lines = items.map((item) => ({
    ...item,
    product: PRODUCTS.find((product) => product.id === item.id),
  }));
  const pricedLines = lines.filter((line) => line.product?.price != null);
  const subtotal = pricedLines.reduce(
    (sum, line) => sum + line.product.price * line.quantity,
    0
  );

  return (
    <section className={pageClass}>
      <div className="mx-auto max-w-[900px]">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#78966B]">Shopping Cart</p>
        <h1 className="mt-2 font-display text-4xl text-[#123D27]">Your Cart</h1>
        {!lines.length ? (
          <div className="mt-8 rounded-3xl border border-[#123D27]/10 bg-[#FBFAF6] p-8 text-center">
            <ShoppingBag className="mx-auto h-8 w-8 text-[#78966B]" />
            <p className="mt-3 font-display text-2xl text-[#123D27]">Your cart is empty</p>
            <Link to={ROUTES.shop} className={`${buttonClass} mt-5`}>Continue shopping</Link>
          </div>
        ) : (
          <>
            <ul className="mt-8 divide-y divide-[#123D27]/10 border-y border-[#123D27]/10">
              {lines.map((line) => (
                <li key={line.id} className="flex flex-wrap items-center gap-4 py-5 sm:flex-nowrap">
                  <div className="flex h-24 w-20 shrink-0 items-center justify-center rounded-xl bg-[#F3F0E7] p-2">
                    {line.product ? <ProductVisual product={line.product} size="xs" compact /> : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link to={`/products/${encodeURIComponent(line.id)}`} className="font-display text-2xl text-[#123D27] hover:text-[#78966B]">
                      {line.product?.name || line.name}
                    </Link>
                    <p className="mt-1 text-xs text-[#292D28]/60">{line.product?.subtitle || line.subtitle}</p>
                    <p className="mt-2 text-sm text-[#123D27]">
                      {line.product?.price != null
                        ? `₹${(line.product.price * line.quantity).toLocaleString('en-IN')}${line.product.isPreviewPrice ? ' · preview' : ''}`
                        : 'Price to be announced'}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button type="button" onClick={() => onUpdateQty(line.id, line.quantity - 1)} aria-label={`Decrease ${line.product?.name || line.name} quantity`} className="rounded-full border border-[#123D27]/20 px-3 py-1.5 text-[#123D27]">−</button>
                    <span className="min-w-5 text-center text-sm">{line.quantity}</span>
                    <button type="button" onClick={() => onUpdateQty(line.id, line.quantity + 1)} aria-label={`Increase ${line.product?.name || line.name} quantity`} className="rounded-full border border-[#123D27]/20 px-3 py-1.5 text-[#123D27]">+</button>
                    <button type="button" onClick={() => onRemove(line.id)} className="ml-2 text-xs text-[#6B2323] underline">Remove</button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[#292D28]/70">
                Subtotal: <strong className="text-[#123D27]">
                  {pricedLines.length === lines.length ? `₹${subtotal.toLocaleString('en-IN')}` : 'Price to be announced'}
                </strong>
                <span className="block text-xs">Preview subtotal only. Checkout is disabled until backend integration is enabled.</span>
              </p>
              <Link to={ROUTES.checkout} className={buttonClass}>Proceed to Checkout <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export function FrontendCheckout({ items }) {
  const lines = items.map((item) => ({
    ...item,
    product: PRODUCTS.find((product) => product.id === item.id),
  })).filter((item) => item.product);
  const total = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  return (
    <section className={pageClass}>
      <div className="mx-auto max-w-[760px]">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#78966B]">Checkout</p>
        <h1 className="mt-2 font-display text-4xl text-[#123D27]">Order Summary</h1>
        {lines.length ? (
          <ul className="mt-8 divide-y divide-[#123D27]/10 border-y border-[#123D27]/10">
            {lines.map((line) => (
              <li key={line.id} className="flex justify-between gap-4 py-4 text-sm">
                <span>{line.product.name} × {line.quantity}</span>
                <strong>₹{(line.product.price * line.quantity).toLocaleString('en-IN')}</strong>
              </li>
            ))}
            <li className="flex justify-between gap-4 py-4 text-sm font-semibold text-[#123D27]">
              <span>Preview subtotal</span><span>₹{total.toLocaleString('en-IN')}</span>
            </li>
          </ul>
        ) : (
          <p className="mt-6 text-sm text-[#292D28]/70">There are no available cart items.</p>
        )}
        <div role="status" className="mt-6 rounded-2xl border border-[#B99A54]/25 bg-[#F3F0E7] p-5 text-sm leading-relaxed text-[#292D28]/75">
          Frontend-only preview: no order is created, no address is submitted, and no payment is taken. Razorpay checkout is unavailable until the backend is connected.
        </div>
        <Link to={ROUTES.cart} className={`${buttonClass} mt-6`}>Return to cart</Link>
      </div>
    </section>
  );
}

export function CategoriesPage() {
  const categories = CATEGORIES.filter((category) => category.id !== 'all');
  return (
    <section className={pageClass}>
      <div className="mx-auto max-w-[1000px]">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#78966B]">Browse the collection</p>
        <h1 className="mt-2 font-display text-4xl text-[#123D27]">Product Categories</h1>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {categories.map((category) => (
            <Link key={category.id} to={`/categories/${category.id}`} className="group flex min-h-36 items-end justify-between rounded-3xl border border-[#E5DDCC] bg-[#FBFAF6] p-6 transition-colors hover:border-[#B99A54]/50">
              <span className="font-display text-3xl text-[#123D27]">{category.label}</span>
              <ArrowRight className="h-5 w-5 text-[#78966B] transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WishlistPage({ ids, onToggleWishlist, onAddToCart, onViewDetail }) {
  const products = PRODUCTS.filter((product) => ids.includes(product.id));
  return (
    <section className={pageClass}>
      <div className="mx-auto max-w-[1000px]">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#78966B]">Saved for later</p>
        <h1 className="mt-2 flex items-center gap-3 font-display text-4xl text-[#123D27]"><Heart className="h-7 w-7" /> Wishlist</h1>
        {products.length ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {products.map((product) => (
              <article key={product.id} className="flex gap-4 rounded-3xl border border-[#E5DDCC] bg-[#FBFAF6] p-5">
                <button type="button" onClick={() => onViewDetail(product)} aria-label={`View ${product.name}`} className="flex h-36 w-28 shrink-0 items-center justify-center rounded-2xl bg-[#F3F0E7] p-3">
                  <ProductVisual product={product} size="sm" compact />
                </button>
                <div className="flex min-w-0 flex-col items-start">
                  <button type="button" onClick={() => onViewDetail(product)} className="text-left font-display text-2xl text-[#123D27]">{product.name}</button>
                  <p className="mt-1 text-xs text-[#292D28]/60">{product.subtitle}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    {product.price != null && !product.isDemo && product.stock !== 0 && (
                      <button type="button" onClick={() => onAddToCart(product)} className="rounded-full bg-[#123D27] px-4 py-2 text-[10px] uppercase tracking-wider text-white">Add to Cart</button>
                    )}
                    <button type="button" onClick={() => onToggleWishlist(product.id)} className="rounded-full border border-[#123D27]/20 px-4 py-2 text-[10px] uppercase tracking-wider text-[#123D27]">Remove</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-[#123D27]/10 bg-[#FBFAF6] p-8 text-center">
            <p className="font-display text-2xl text-[#123D27]">Your wishlist is empty</p>
            <p className="mt-2 text-sm text-[#292D28]/65">Save products using the heart on a product card or detail page.</p>
            <Link to={ROUTES.products} className={`${buttonClass} mt-5`}>Browse products</Link>
          </div>
        )}
      </div>
    </section>
  );
}

export function InformationPage({ eyebrow = 'RV Nutrifoods', title, message, link }) {
  return (
    <section className={pageClass}>
      <div className="mx-auto max-w-[760px] rounded-3xl border border-[#123D27]/10 bg-[#FBFAF6] p-7 sm:p-10">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#78966B]">{eyebrow}</p>
        <h1 className="mt-2 font-display text-4xl text-[#123D27]">{title}</h1>
        <p className="mt-5 text-base leading-relaxed text-[#292D28]/75">{message}</p>
        {link && <Link to={link.to} className={`${buttonClass} mt-6`}>{link.label} <ArrowRight className="h-4 w-4" /></Link>}
      </div>
    </section>
  );
}

export function NotFoundPage() {
  return <InformationPage eyebrow="404" title="Page not found" message="This page does not exist. Browse the collection or return to the homepage." link={{ to: ROUTES.home, label: 'Go home' }} />;
}
