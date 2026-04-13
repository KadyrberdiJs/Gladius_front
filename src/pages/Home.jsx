import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import CollectionCard from '../components/CollectionCard';
import ProductCard from '../components/ProductCard';
import { getHomeData } from '../api/products';
import ForHerImg from '../assets/For_her.png';
import ForHimImg from '../assets/For_him.png';
import AllImg from '../assets/All.png';
import { Helmet } from 'react-helmet-async';

const Home = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getHomeData();
        setData(response);
      } catch (err) {
        console.error("Home data fetch failed", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return (
    <div className="h-screen w-full flex items-center justify-center bg-white">
      <motion.div
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-sm tracking-[0.4em] uppercase font-light"
      >
        Gladius
      </motion.div>
    </div>
  );

  return (
    <div className="bg-pageBg text-primary">
      <Helmet>
        <title>GLADIUS | Luxury Fragrance & Olfactory Art</title>
        <meta name="description" content="Welcome to GLADIUS. Discover our exclusive collection of premium fragrances, curated for those who seek the extraordinary." />
      </Helmet>
      {/* Hero Section */}
      {data?.hero_parfume?.[0] && (
        <Hero data={data.hero_parfume[0]} />
      )}

      {/* Featured Collection Grid */}
      <section className="px-8 md:px-16 py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-[1400px] mx-auto">
          <CollectionCard
            title="For Her"
            image={ForHerImg}
            link="/catalog/women"
          />
          <CollectionCard
            title="For Him"
            image={ForHimImg}
            link="/catalog/men"
          />
          <CollectionCard
            title="All collections"
            image={AllImg}
            link="/catalog/universal"
          />
        </div>
      </section>

      {/* About Section */}
      <section className="py-48 px-8 md:px-16 bg-cardBg overflow-hidden">
        <div className="max-w-[800px] mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-xs uppercase tracking-[0.4em] mb-12 text-secondary font-medium"
          >
            Our Philosophy
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="text-3xl md:text-5xl font-serif italic tracking-wide leading-tight text-primary"
          >
            "A fragrance is more than an accessory. It is a signature, an invisible language that speaks of who you are, without a single word being whispered."
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="h-[1px] w-32 bg-accent mx-auto mt-16 origin-center"
          />
        </div>
      </section>

      {/* Featured Perfumes */}
      {data?.featured_parfumes?.length > 0 && (
        <section className="px-4 md:px-16 py-24 container mx-auto">
          <div className="flex justify-between items-end mb-16 border-b border-gray-200 pb-8">
            <div>
              <span className="text-[10px] uppercase tracking-[0.4em] text-secondary">Curated Selection</span>
              <h2 className="text-3xl md:text-4xl font-serif mt-4 tracking-tighter text-primary">Featured Fragrances</h2>
            </div>
            <Link to="/catalog/all" className="text-[10px] uppercase tracking-[0.2em] border-b border-primary pb-1 mb-2 hover:text-accent hover:border-accent transition-all duration-500">
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-12 md:gap-y-16">
            {data.featured_parfumes.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                brand={product.brand_name}
                price={`${product.price} m.`}
                image={`http://localhost:8000${product.image}`}
              />
            ))}
          </div>
        </section>
      )}

      {/* Elite/In-Demand Perfumes */}
      {data?.elite_parfumes?.length > 0 && (
        <section className="px-4 md:px-16 py-32 bg-cardBg relative overflow-hidden">
          <div className="container mx-auto">
            <div className="flex justify-between items-end mb-16 border-b border-primary/20 pb-8 relative z-10">
              <div>
                <span className="text-[10px] uppercase tracking-[0.4em] text-accent">Curated For You</span>
                <h2 className="text-3xl md:text-5xl font-serif mt-4 tracking-tighter text-primary italic">In-Demand Fragrances</h2>
              </div>
            </div>

            <div className="flex flex-col gap-24">
              {data.elite_parfumes.map((item, index) => {
                const { text, product } = item;
                const isEven = index % 2 === 0;
                return (
                  <motion.div
                    key={item.id || index}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 lg:gap-24`}
                  >
                    {/* Image */}
                    <div className="w-full md:w-1/2 relative group">
                      <Link to={`/catalog/product/${product.id}`} className="block relative overflow-hidden rounded-2xl shadow-lg">
                        <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
                        <img
                          src={`http://localhost:8000${product.image}`}
                          alt={product.name}
                          className="w-full h-[400px] md:h-[600px] object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                        />
                      </Link>
                    </div>

                    {/* Content */}
                    <div className="w-full md:w-1/2 flex flex-col justify-center text-center md:text-left">
                      <span className="text-accent text-[10px] uppercase tracking-[0.4em] font-semibold mb-4">
                        {product.brand_name}
                      </span>
                      <h3 className="text-4xl md:text-6xl font-serif italic mb-6 text-primary">
                        {product.name}
                      </h3>
                      <p className="text-secondary font-sans font-light text-sm md:text-base leading-relaxed mb-8 max-w-md mx-auto md:mx-0">
                        {/* Mobile: truncate to 20 chars */}
                        <span className="md:hidden">{text.length > 90 ? text.slice(0, 90) + '…' : text}</span>
                        {/* Desktop: full text */}
                        <span className="hidden md:inline">{text}</span>
                      </p>

                      <div className="flex items-center justify-center md:justify-start gap-8">
                        <span className="text-xl font-medium text-primary">
                          {product.price} m.
                        </span>
                        <Link
                          to={`/catalog/product/${product.id}`}
                          className="px-8 py-3 bg-transparent border border-accent text-accent text-[10px] uppercase tracking-[0.2em] font-medium hover:bg-accent hover:text-white transition-all duration-400 backdrop-blur-sm"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Discount Perfumes */}
      {data?.discount_parfumes?.length > 0 && (
        <section className="px-4 md:px-16 py-24 container mx-auto">
          <div className="flex justify-between items-end mb-16 border-b border-gray-200 pb-8">
            <div>
              <span className="text-[10px] uppercase tracking-[0.4em] text-accent">Limited Time Offers</span>
              <h2 className="text-3xl md:text-4xl font-serif mt-4 tracking-tighter text-primary">Special Discounts</h2>
            </div>
            <Link to="/catalog/all" className="text-[10px] uppercase tracking-[0.2em] border-b border-primary pb-1 mb-2 hover:text-accent hover:border-accent transition-all duration-500">
              Shop Sale →
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-12 md:gap-y-16">
            {data.discount_parfumes.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                brand={product.brand_name}
                price={`${product.price} m.`}
                image={`http://localhost:8000${product.image}`}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
