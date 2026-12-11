/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Analytics } from '@vercel/analytics/react';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import AuthProvider from './components/AuthProvider';
import NavigationProgress from './components/NavigationProgress';
import Home from './pages/Home';
import { useUniversalSearchStore } from './store/useUniversalSearchStore';
import { lazyWithRetry as lazy } from './utils/lazyWithRetry';

// Lazy load global popups, modals, and drawers
const UniversalSearchModal = lazy(() => import('./components/UniversalSearchModal'));
const CartDrawer = lazy(() => import('./components/CartDrawer'));
const OfferPopup = lazy(() => import('./components/OfferPopup'));
const AuthModal = lazy(() => import('./components/AuthModal'));
const ProductAssistant = lazy(() => import('./components/ProductAssistant'));
const WishlistDrawer = lazy(() => import('./components/WishlistDrawer'));
const WishlistToastContainer = lazy(() => import('./components/WishlistToastContainer'));
const AdminNotificationToast = lazy(() => import('./components/AdminNotificationToast'));
const AddedToCartBanner = lazy(() => import('./components/AddedToCartBanner'));

// Lazy load heavy pages
const ProductsPage = lazy(() => import('./pages/ProductsPage'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'));
const ColorDetailsPage = lazy(() => import('./pages/ColorDetailsPage'));
const ColoursPage = lazy(() => import('./pages/ColoursPage'));
const ColorPickerPage = lazy(() => import('./pages/ColorPickerPage'));
const TexturesPage = lazy(() => import('./pages/TexturesPage'));
const VisualizerPage = lazy(() => import('./pages/VisualizerPage'));
const CalculatorPage = lazy(() => import('./pages/CalculatorPage'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const PaymentPage = lazy(() => import('./pages/PaymentPage'));
const OrderSuccessPage = lazy(() => import('./pages/OrderSuccessPage'));
const MyOrdersPage = lazy(() => import('./pages/MyOrdersPage'));
const OrderDetailsPage = lazy(() => import('./pages/OrderDetailsPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const RefundPolicyPage = lazy(() => import('./pages/RefundPolicyPage'));
const ShippingPolicyPage = lazy(() => import('./pages/ShippingPolicyPage'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const AccountSettingsPage = lazy(() => import('./pages/AccountSettingsPage'));
const LocationSEOPage = lazy(() => import('./pages/LocationSEOPage'));
const PaintingServiceSEOPage = lazy(() => import('./pages/PaintingServiceSEOPage'));
const InteriorPaintingPage = lazy(() => import('./pages/InteriorPaintingPage'));
const ExteriorPaintingPage = lazy(() => import('./pages/ExteriorPaintingPage'));
const WaterproofingPage = lazy(() => import('./pages/WaterproofingPage'));
const WoodPaintingPage = lazy(() => import('./pages/WoodPaintingPage'));
const IndustrialFlooringPage = lazy(() => import('./pages/IndustrialFlooringPage'));
const TexturePaintingPage = lazy(() => import('./pages/TexturePaintingPage'));
const TrackOrderPage = lazy(() => import('./pages/TrackOrderPage'));
const ComparePaintsPage = lazy(() => import('./pages/ComparePaintsPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

// Wrap Outlet in AnimatePresence with location key to trigger animations on route change
function PageLayout() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  
  return (
    <div className={`w-full flex-grow flex flex-col animate-in fade-in duration-300 ${isHome ? '' : 'pt-8 sm:pt-10 lg:pt-12'}`}>
      <Suspense fallback={<div className="min-h-[50vh] flex items-center justify-center"><div className="w-8 h-8 border-4 border-gold border-t-transparent rounded-full animate-spin"></div></div>}>
        <Outlet />
      </Suspense>
    </div>
  );
}

function AnimatedRoutes() {
  return (
    <Routes>
      <Route element={<PageLayout />}>
        {/* Core Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/faqs" element={<FaqPage />} />
        
        {/* SEO E-Commerce Routes */}
        <Route path="/buy-paint-online" element={<ProductsPage />} />
        <Route path="/c/:categorySlug" element={<ProductsPage />} />
        <Route path="/brands/:brandSlug" element={<ProductsPage />} />
        <Route path="/p/:productSlug" element={<ProductDetailPage />} />
        
        {/* Local SEO Routs */}
        <Route path="/store/:locationSlug" element={<LocationSEOPage />} />
        <Route path="/painting-services" element={<PaintingServiceSEOPage />} />
        <Route path="/painting-services/:locationSlug" element={<PaintingServiceSEOPage />} />
        <Route path="/services/interior-wall-painting" element={<InteriorPaintingPage />} />
        <Route path="/services/interior-wall-painting/:locationSlug" element={<InteriorPaintingPage />} />
        <Route path="/services/exterior-wall-painting" element={<ExteriorPaintingPage />} />
        <Route path="/services/exterior-wall-painting/:locationSlug" element={<ExteriorPaintingPage />} />
        <Route path="/services/waterproofing" element={<WaterproofingPage />} />
        <Route path="/services/waterproofing/:locationSlug" element={<WaterproofingPage />} />
        <Route path="/services/wood-metal-painting" element={<WoodPaintingPage />} />
        <Route path="/services/wood-metal-painting/:locationSlug" element={<WoodPaintingPage />} />
        <Route path="/services/industrial-flooring" element={<IndustrialFlooringPage />} />
        <Route path="/services/industrial-flooring/:locationSlug" element={<IndustrialFlooringPage />} />
        <Route path="/services/texture-design-painting" element={<TexturePaintingPage />} />
        <Route path="/services/texture-design-painting/:locationSlug" element={<TexturePaintingPage />} />
        <Route path="/color/:brandSlug/:familySlug/:shadeSlug" element={<ColorDetailsPage />} />
        <Route path="/color/:shadeSlug" element={<ColorDetailsPage />} />

        {/* Colour & Texture Browsing + Tools */}
        <Route path="/colours" element={<ColoursPage />} />
        <Route path="/colours/family/:familySlug" element={<ColoursPage />} />
        <Route path="/colours/:brandSlug" element={<ColoursPage />} />
        <Route path="/colours/:brandSlug/:familySlug" element={<ColoursPage />} />
        <Route path="/color-picker" element={<ColorPickerPage />} />
        <Route path="/textures" element={<TexturesPage />} />
        <Route path="/textures/:textureSlug" element={<TexturesPage />} />
        <Route path="/visualizer" element={<VisualizerPage />} />
        <Route path="/calculator" element={<CalculatorPage />} />
        <Route path="/compare-paints" element={<ComparePaintsPage />} />
        <Route path="/track-order" element={<TrackOrderPage />} />
        
        {/* Blog */}
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        
        {/* E-Commerce Flow */}
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/order-success" element={<OrderSuccessPage />} />
        
        {/* Account / Dashboard */}
        <Route path="/settings" element={<AccountSettingsPage />} />
        <Route path="/account" element={<AccountSettingsPage />} />
        <Route path="/account-dashboard" element={<AccountSettingsPage />} />
        <Route path="/my-orders" element={<MyOrdersPage />} />
        <Route path="/order/:id" element={<OrderDetailsPage />} />
        <Route path="/admin" element={<AdminDashboard />} />

        {/* Policies */}
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/refund-policy" element={<RefundPolicyPage />} />
        <Route path="/shipping-policy" element={<ShippingPolicyPage />} />
        
        {/* 404 Not Found */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  const [loadOverlays, setLoadOverlays] = React.useState(false);
  const isSearchOpen = useUniversalSearchStore((s) => s.isOpen);
  const openSearch = useUniversalSearchStore((s) => s.openSearch);
  const closeSearch = useUniversalSearchStore((s) => s.closeSearch);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (useUniversalSearchStore.getState().isOpen) {
          closeSearch();
        } else {
          openSearch();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openSearch, closeSearch]);

  React.useEffect(() => {
    let loaded = false;
    const loadNow = () => {
      if (loaded) return;
      loaded = true;
      setLoadOverlays(true);
      cleanup();
    };

    const cleanup = () => {
      window.removeEventListener('scroll', loadNow);
      window.removeEventListener('mousemove', loadNow);
      window.removeEventListener('touchstart', loadNow);
      window.removeEventListener('keydown', loadNow);
    };

    window.addEventListener('scroll', loadNow, { passive: true });
    window.addEventListener('mousemove', loadNow, { passive: true });
    window.addEventListener('touchstart', loadNow, { passive: true });
    window.addEventListener('keydown', loadNow, { passive: true });

    const timer = setTimeout(loadNow, 3500);

    return () => {
      cleanup();
      clearTimeout(timer);
    };
  }, []);

  return (
    <HelmetProvider>
      <AuthProvider>
        <Router>
        <NavigationProgress />
        <ScrollToTop />
        <div className="min-h-screen bg-royale-bg text-ivory selection:bg-gold/50 selection:text-white flex flex-col">
          <Header />
          <main className="flex-grow pt-[38px]">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
        {(isSearchOpen || loadOverlays) && (
          <Suspense fallback={null}>
            <UniversalSearchModal />
          </Suspense>
        )}
        {loadOverlays && (
          <Suspense fallback={null}>
            <OfferPopup />
            <CartDrawer />
            <WishlistDrawer />
            <WishlistToastContainer />
            <AdminNotificationToast />
            <AddedToCartBanner />
            <AuthModal />
            <ProductAssistant />
          </Suspense>
        )}
      </Router>
    </AuthProvider>
    <Analytics />
    </HelmetProvider>
  );
}
