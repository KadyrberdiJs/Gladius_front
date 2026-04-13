import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { useAuthStore } from './store/authStore';
import { useCartStore } from './store/cartStore';
import { getProfile } from './api/auth';
import { getCart } from './api/cart';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Lazy load pages
const Home = lazy(() => import('./pages/Home'));
const Catalog = lazy(() => import('./pages/Catalog'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Cart = lazy(() => import('./pages/Cart'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Profile = lazy(() => import('./pages/Profile'));
const NotFound = lazy(() => import('./pages/NotFound'));
const About = lazy(() => import('./pages/About'));

function App() {
  const setUser = useAuthStore((state) => state.setUser);
  const setAuthInitialized = useAuthStore((state) => state.setInitialized);
  const setCart = useCartStore((state) => state.setCart);

  useEffect(() => {
    const initApp = async () => {
      // Check Auth
      try {
        const user = await getProfile();
        setUser(user);
      } catch (err) {
        setUser(null);
      } finally {
        setAuthInitialized(true);
      }

      // Fetch Cart
      try {
        const cartData = await getCart();
        setCart(cartData);
      } catch (err) {
        console.error("Initial cart fetch failed", err);
      }
    };
    initApp();
  }, [setUser, setAuthInitialized, setCart]);

  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <Helmet>
          <title>GLADIUS | Luxury Fragrance</title>
          <meta name="description" content="Experience the pinnacle of olfactory art with Gladius." />
        </Helmet>
        
        <Navbar />
        
        <main className="min-h-screen">
          <Suspense fallback={
            <div className="h-screen w-full flex items-center justify-center bg-white">
              <div className="text-sm tracking-[0.4em] uppercase font-light animate-pulse">Gladius</div>
            </div>
          }>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/catalog/:categorySlug" element={<Catalog />} />
              <Route path="/catalog/product/:productId" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={
                <ProtectedRoute>
                  <Checkout />
                </ProtectedRoute>
              } />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/profile" element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        
        <Footer />
      </Router>
    </HelmetProvider>
  );
}

export default App;
