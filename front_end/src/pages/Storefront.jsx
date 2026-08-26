import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productApi } from '../api/productApi';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';

const Storefront = () => {
  const { isAuthenticated } = useAuth();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      if (isAuthenticated) {
        try {
          const data = await productApi.getAll();
          setFeaturedProducts(data.slice(0, 4));
        } catch (err) {
          console.error('Could not fetch featured products', err);
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, [isAuthenticated]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full h-[90vh] min-h-[600px] flex flex-col justify-center items-center overflow-hidden px-4 md:px-16">
        <div
          className="absolute inset-0 bg-cover bg-center w-full h-full opacity-30 mix-blend-luminosity"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDyqfLfkwMqJ2_nVHARdhm6z122eOv7h68fG9vatkArAGk36dINV1a0kAr2WaC5BE9nNBZ6HmOcW8Y4y9PIZtz27R4aqX0QRxFNPAmNTb0xxbpy6jhGDIgH477C4J1Z8p9eUWHZC-hklzw99Z4NIM4vqMGcUylY4bMSveFuoN_VStz1r8PzodaVDGiaYnbS23seex0en7ktCZFuBaaBJ6EjD-G15XRVnoVYjErbjKKF4XyHbnEPKBw9')",
          }}
        ></div>

        {/* Ambient Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/50 via-transparent to-[#0a0a0a]"></div>

        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl pt-16">
          <img
            alt="Enigma Logo"
            className="w-24 h-24 mb-6 rounded-sm opacity-90"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3YsZfjx9vNU4e_8EVPAJ5Qby2I6cUn48Cs4cokdl5hpihMYH11f42SbP9wPNl-pzR8--lwY8SbLtct9FhQbkSY5Giso5HDISHYnQ0AU5Py8K0q30T0cnQ44RCGCgnOsFx87BdjNxT8ApBBamJzWorKI9dWwHMKyN0TwpxLL5MjATphnb8m0kqHRa0S0Z1tAtvM0nUyWmneAyFflZ0o2SzedxTKt9rk59LK8IWRvDbYh7hXzXfSFOE"
          />
          <h1 className="font-display-lg text-4xl sm:text-6xl md:text-[84px] font-bold text-primary mb-6 tracking-tight leading-none text-glow">
            ELEVATE YOUR GAME
          </h1>
          <p className="font-body-lg text-sm sm:text-base md:text-lg text-on-surface-variant mb-10 max-w-2xl">
            Precision engineering meets minimalist stealth aesthetics. Experience the pinnacle of gaming hardware, crafted for operatives who demand absolute superiority.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/products"
              className="btn-primary text-xs sm:text-sm px-8 py-4 uppercase tracking-widest font-bold hover:scale-105 transition-transform duration-300 rounded-sm shadow-[0_0_25px_rgba(144,255,0,0.3)]"
            >
              Explore Arsenal
            </Link>
            {!isAuthenticated && (
              <Link
                to="/auth"
                className="btn-secondary text-xs sm:text-sm px-8 py-4 uppercase tracking-widest font-bold rounded-sm hover:scale-105 transition-transform duration-300"
              >
                Access System
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Featured Preview Section if Authenticated */}
      {isAuthenticated && featuredProducts.length > 0 && (
        <section className="max-w-[1440px] mx-auto px-4 md:px-16 py-16 w-full">
          <div className="flex justify-between items-end mb-10 border-b border-border-subtle pb-4">
            <div>
              <p className="font-label-caps text-xs text-primary-fixed-dim uppercase tracking-widest">DEPLOYED SPECS</p>
              <h2 className="font-headline-md text-2xl md:text-3xl text-primary mt-1">Featured Hardware</h2>
            </div>
            <Link
              to="/products"
              className="font-label-caps text-xs text-primary-fixed-dim hover:underline flex items-center gap-1"
            >
              VIEW FULL ARSENAL <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <ProductCard product={featuredProducts[0]} featured={true} />
            {featuredProducts.slice(1).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Storefront;
