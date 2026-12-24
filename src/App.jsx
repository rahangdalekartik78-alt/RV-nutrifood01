import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import { CATEGORIES, PRODUCTS } from './data/productService';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import IngredientsStory from './components/IngredientsStory';
import CapsuleFormation from './components/CapsuleFormation';
import CustomerCarousel from './components/CustomerCarousel';
import CollectionSection from './components/CollectionSection';
import ProductDetailPage from './components/ProductDetailPage';
import BrandStorySection from './components/BrandStorySection';
import BotanicalProfilesPage from './components/BotanicalProfilesPage';
import OurStoryPage from './components/OurStoryPage';
import AuthPage from './components/AuthPage';
import FinalHeroSection from './components/FinalHeroSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import SearchOverlay from './components/SearchOverlay';
import {
  CartPage,
  CategoriesPage,
  FrontendCheckout,
  InformationPage,
  NotFoundPage,
  WishlistPage,
} from './components/StorePages';
import { ROUTES } from './routes';

const CART_KEY = 'rv_cart';
const WISHLIST_KEY = 'rv_wishlist';
const USER_KEY = 'rv_user';

function readUser() {
  try {
    const value = JSON.parse(window.localStorage.getItem(USER_KEY) || 'null');
    return value && typeof value === 'object' && value.email ? value : null;
  } catch {
    return null;
  }
}

function readArray(key) {
  try {
    const value = JSON.parse(window.localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function HomePage({ onDiscover, onExploreIngredients, onAddToCart, onViewDetail, onToggleWishlist, wishlistIds }) {
  return (
    <main>
      <HeroSection onDiscover={onDiscover} onExploreIngredients={onExploreIngredients} />
      <IngredientsStory />
      <CollectionSection
        onAddToCart={onAddToCart}
        onViewDetail={onViewDetail}
        onToggleWishlist={onToggleWishlist}
        wishlistIds={wishlistIds}
        productList={[PRODUCTS[0], PRODUCTS[1], PRODUCTS[0]]}
      />
      <CapsuleFormation />
      <CustomerCarousel />
      <BrandStorySection />
      <FinalHeroSection onDiscover={onDiscover} />
    </main>
  );
}

function ProductRoute({ wishlistIds = [], ...props }) {
  const { slug } = useParams();
  const product = PRODUCTS.find((item) => item.id === slug);
  if (!product) return <NotFoundPage />;
  return <ProductDetailPage key={product.id} product={product} isWishlisted={wishlistIds.includes(product.id)} {...props} />;
}

function CategoryRoute(props) {
  const { slug } = useParams();
  const category = CATEGORIES.find((item) => item.id === slug && item.id !== 'all');
  if (!category) return <NotFoundPage />;
  return (
    <CollectionSection
      {...props}
      headingLevel="h1"
      categoryFilter={category.id}
      repeatFeatured={false}
      showBrowseControls
      title={`${category.label} Products`}
      eyebrow="Browse by category"
    />
  );
}

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [cart, setCart] = useState(() =>
    readArray(CART_KEY).filter((item) => PRODUCTS.some((product) => product.id === item?.id))
  );
  const [wishlistIds, setWishlistIds] = useState(() =>
    readArray(WISHLIST_KEY).filter((id) => PRODUCTS.some((product) => product.id === id))
  );
  const [user, setUser] = useState(() => readUser());
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const productRoute = location.pathname.startsWith('/products/');
  const shopRoute = location.pathname === ROUTES.shop;
  const solidNavRoute =
    productRoute ||
    shopRoute ||
    location.pathname === ROUTES.botanicalProfiles ||
    location.pathname === ROUTES.ourStory ||
    location.pathname === ROUTES.about ||
    location.pathname === ROUTES.login ||
    location.pathname === ROUTES.register ||
    location.pathname === ROUTES.forgotPassword ||
    location.pathname === ROUTES.account;
  const totalItems = cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      showToast('Cart changes could not be saved in this browser.');
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlistIds));
    } catch {
      showToast('Wishlist changes could not be saved in this browser.');
    }
  }, [wishlistIds]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const id = location.hash.slice(1);
      if (id) document.getElementById(decodeURIComponent(id))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else window.scrollTo({ top: 0, behavior: 'auto' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const product = PRODUCTS.find((item) => `/products/${encodeURIComponent(item.id)}` === location.pathname);
    document.title = product
      ? `${product.name} | RV Nutrifoods`
      : location.pathname === ROUTES.shop || location.pathname === ROUTES.products
        ? 'Shop Supplements | RV Nutrifoods'
        : location.pathname === ROUTES.botanicalProfiles
          ? 'Botanical Profiles | RV Nutrifoods'
          : location.pathname === ROUTES.ourStory || location.pathname === ROUTES.about
            ? 'Our Story | RV Nutrifoods'
            : location.pathname === ROUTES.login
              ? 'Sign In | RV Nutrifoods'
              : location.pathname === ROUTES.register
                ? 'Create Account | RV Nutrifoods'
                : location.pathname === ROUTES.forgotPassword
                  ? 'Reset Password | RV Nutrifoods'
                  : 'RV Nutrifoods — Skin Radiance Collagen';
  }, [location.pathname]);

  const showToast = useCallback((message) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2400);
  }, []);

  const navigateToPath = useCallback((path) => {
    setCartOpen(false);
    setSearchOpen(false);
    navigate(path);
  }, [navigate]);

  const navigateToHome = useCallback((hash = '') => {
    navigate({ pathname: ROUTES.home, hash: hash ? (hash.startsWith('#') ? hash : `#${hash}`) : '' });
  }, [navigate]);

  const navigateToShop = useCallback(() => navigateToPath(ROUTES.shop), [navigateToPath]);
  const navigateToProduct = useCallback((productOrId) => {
    const id = typeof productOrId === 'string' ? productOrId : productOrId.id;
    navigateToPath(`/products/${encodeURIComponent(id)}`);
  }, [navigateToPath]);

  const handleAddToCart = useCallback((product, quantity = 1) => {
    if (product.price == null || product.stock === 0 || product.isDemo) {
      showToast('This product is not currently available to purchase.');
      return false;
    }
    const current = cart.find((item) => item.id === product.id)?.quantity || 0;
    if (Number.isInteger(product.stock) && current + quantity > product.stock) {
      showToast('The requested quantity is greater than the available stock.');
      return false;
    }
    const next = cart.some((item) => item.id === product.id)
      ? cart.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item)
      : [...cart, { id: product.id, name: product.name, subtitle: product.subtitle, quantity }];
    setCart(next);
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(next));
    } catch {
      showToast('Cart changes could not be saved in this browser.');
    }
    showToast(`${quantity} × ${product.name} added to your cart`);
    return true;
  }, [cart, showToast]);

  const handleBuyNow = useCallback((product, quantity) => {
    if (handleAddToCart(product, quantity)) navigateToPath(ROUTES.checkout);
  }, [handleAddToCart, navigateToPath]);

  const handleUpdateQty = useCallback((id, nextQuantity) => {
    const product = PRODUCTS.find((item) => item.id === id);
    if (nextQuantity > 0 && Number.isInteger(product?.stock) && nextQuantity > product.stock) {
      showToast('The requested quantity is greater than the available stock.');
      return;
    }
    setCart((items) => nextQuantity <= 0
      ? items.filter((item) => item.id !== id)
      : items.map((item) => item.id === id ? { ...item, quantity: nextQuantity } : item));
  }, [showToast]);

  const handleRemove = useCallback((id) => {
    setCart((items) => items.filter((item) => item.id !== id));
  }, []);

  const toggleWishlist = useCallback((id) => {
    setWishlistIds((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id]);
  }, []);

  const handleAuthSuccess = useCallback((nextUser) => {
    setUser(nextUser);
    try {
      window.localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
    } catch {
      // Ignore storage errors in restricted environments
    }
    showToast(`Signed in as ${nextUser.name}`);
  }, [showToast]);

  const handleLogout = useCallback(() => {
    setUser(null);
    try {
      window.localStorage.removeItem(USER_KEY);
    } catch {
      // Ignore storage errors
    }
    showToast('You have been signed out.');
  }, [showToast]);

  const productProps = {
    onAddToCart: handleAddToCart,
    onBuyNow: handleBuyNow,
    onBackToCollection: navigateToShop,
    onViewDetail: navigateToProduct,
    onSelectProduct: navigateToProduct,
    onToggleWishlist: toggleWishlist,
  };

  return (
    <div className="grain-overlay min-h-screen bg-[#F7F6F0] text-[#292D28]">
      <Navbar
        isProductPage={solidNavRoute}
        isShopPage={shopRoute}
        pathname={location.pathname}
        onNavigateHome={navigateToHome}
        onNavigateShop={navigateToShop}
        onNavigatePath={navigateToPath}
        cartCount={totalItems}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => navigateToPath(ROUTES.wishlist)}
        onOpenAccount={() => navigateToPath(ROUTES.account)}
        onOpenSearch={() => setSearchOpen(true)}
        onShopNow={navigateToShop}
        user={user}
        onLogout={handleLogout}
        onOpenAuth={(mode) => navigateToPath(mode === 'signup' ? ROUTES.register : ROUTES.login)}
      />

      <Routes>
        <Route path={ROUTES.home} element={
          <HomePage
            onDiscover={() => navigateToProduct(PRODUCTS[0])}
            onExploreIngredients={() => navigateToHome('#ingredients')}
            onAddToCart={handleAddToCart}
            onViewDetail={navigateToProduct}
            onToggleWishlist={toggleWishlist}
            wishlistIds={wishlistIds}
          />
        } />
        <Route path={ROUTES.shop} element={
          <CollectionSection {...productProps} headingLevel="h1" showBrowseControls repeatFeatured={false} />
        } />
        <Route path={ROUTES.products} element={
          <CollectionSection {...productProps} headingLevel="h1" showBrowseControls repeatFeatured={false} />
        } />
        <Route path={ROUTES.categories} element={<CategoriesPage />} />
        <Route path={ROUTES.category} element={<CategoryRoute {...productProps} />} />
        <Route path={ROUTES.product} element={
          <ProductRoute {...productProps} wishlistIds={wishlistIds} />
        } />
        <Route path={ROUTES.cart} element={
          <CartPage items={cart} onUpdateQty={handleUpdateQty} onRemove={handleRemove} />
        } />
        <Route path={ROUTES.wishlist} element={
          <WishlistPage
            ids={wishlistIds}
            onToggleWishlist={toggleWishlist}
            onAddToCart={handleAddToCart}
            onViewDetail={navigateToProduct}
          />
        } />
        <Route path={ROUTES.account} element={
          <InformationPage eyebrow="Customer Account" title="My Account" message="Account sign-in and order history require the Express backend, which is intentionally not connected in this frontend-only development mode." link={{ to: ROUTES.products, label: 'Browse products' }} />
        } />
        <Route path={ROUTES.login} element={
          <AuthPage mode="login" user={user} onAuthSuccess={handleAuthSuccess} />
        } />
        <Route path={ROUTES.register} element={
          <AuthPage mode="register" user={user} onAuthSuccess={handleAuthSuccess} />
        } />
        <Route path={ROUTES.forgotPassword} element={
          <AuthPage mode="forgot" user={user} onAuthSuccess={handleAuthSuccess} />
        } />
        <Route path={ROUTES.orders} element={
          <InformationPage eyebrow="Customer Account" title="Order History" message="Orders are not saved in this frontend-only preview. A connected backend is required to create and retrieve real orders." />
        } />
        <Route path={ROUTES.order} element={
          <InformationPage eyebrow="Customer Account" title="Order Details" message="Order details are unavailable because this frontend-only preview does not save orders." link={{ to: ROUTES.orders, label: 'Back to order history' }} />
        } />
        <Route path={ROUTES.trackOrder} element={
          <InformationPage eyebrow="Order Support" title="Track Order" message="Shipment tracking requires saved orders and a connected fulfillment service. Neither is active in this frontend-only preview." link={{ to: ROUTES.orders, label: 'View order history' }} />
        } />
        <Route path={ROUTES.profile} element={
          <InformationPage eyebrow="Customer Account" title="My Profile" message="Profile viewing and editing require backend account services, which are not active in this frontend-only preview." link={{ to: ROUTES.account, label: 'Back to account' }} />
        } />
        <Route path={ROUTES.editProfile} element={
          <InformationPage eyebrow="Customer Account" title="Edit Profile" message="Profile editing is not available because the backend currently exposes no profile update endpoint." link={{ to: ROUTES.profile, label: 'Back to profile' }} />
        } />
        <Route path={ROUTES.addresses} element={
          <InformationPage eyebrow="Customer Account" title="Saved Addresses" message="Address storage requires backend account services, which are not active in this frontend-only preview." link={{ to: ROUTES.checkout, label: 'View checkout information' }} />
        } />
        <Route path={ROUTES.checkout} element={<FrontendCheckout items={cart} />} />
        <Route path={ROUTES.admin} element={
          <InformationPage eyebrow="Store Management" title="Admin" message="The admin dashboard requires the Express backend and is not available in frontend-only development mode." />
        } />
        <Route path={ROUTES.about} element={<OurStoryPage />} />
        <Route path={ROUTES.ourStory} element={<OurStoryPage />} />
        <Route path={ROUTES.botanicalProfiles} element={<BotanicalProfilesPage />} />
        <Route path={ROUTES.contact} element={
          <InformationPage eyebrow="Customer Support" title="Contact Us" message="Official support contact details and a contact-submission API have not been provided. Support contact links cannot be enabled until those details are configured." />
        } />
        <Route path={ROUTES.offers} element={
          <InformationPage eyebrow="Offers" title="Current Offers" message="Offer validation requires the backend, which is not running in this frontend-only preview. No discounts are applied or claimed here." link={{ to: ROUTES.cart, label: 'View cart' }} />
        } />
        <Route path={ROUTES.privacy} element={
          <InformationPage eyebrow="Policies" title="Privacy Policy" message="A reviewed privacy policy has not been supplied. This page is intentionally marked unpublished instead of displaying invented legal terms." />
        } />
        <Route path={ROUTES.terms} element={
          <InformationPage eyebrow="Policies" title="Terms and Conditions" message="Reviewed terms and conditions have not been supplied. This page is intentionally marked unpublished instead of displaying invented legal terms." />
        } />
        <Route path={ROUTES.shipping} element={
          <InformationPage eyebrow="Policies" title="Shipping Policy" message="Shipping timelines, service areas, and delivery charges have not been provided, so no shipping promises are shown." />
        } />
        <Route path={ROUTES.returns} element={
          <InformationPage eyebrow="Policies" title="Return and Refund Policy" message="A reviewed return and refund policy has not been supplied. This page is intentionally marked unpublished instead of displaying invented terms." />
        } />
        <Route path={ROUTES.notFound} element={<NotFoundPage />} />
      </Routes>

      <Footer onNavigateHome={navigateToHome} onNavigatePath={navigateToPath} />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        unitPrice=""
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClear={() => setCart([])}
        user={user}
        onOpenAuth={(mode) => navigateToPath(mode === 'signup' ? ROUTES.register : ROUTES.login)}
        onNavigatePath={navigateToPath}
      />

      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={navigateToProduct}
        onSelectIngredient={() => navigateToHome('#ingredients')}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="fixed bottom-6 left-1/2 z-[95] inline-flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-[#0B2F1D] px-5 py-3 text-xs tracking-wide text-[#F7F6F0] shadow-[0_18px_45px_rgba(11,47,29,0.3)]"
            role="status"
          >
            <Check className="h-3.5 w-3.5 text-[#DFBC6E]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
