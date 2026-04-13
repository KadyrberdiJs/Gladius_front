import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { getCatalog, searchCatalog } from '../api/products';
import { UI_TEXT } from '../utils/constants';
import ProductCard from '../components/ProductCard';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';

const Catalog = () => {
    const { categorySlug } = useParams();
    const [searchParams, setSearchParams] = useSearchParams();
    
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [pageCount, setPageCount] = useState(1);

    const currentPage = parseInt(searchParams.get('page') || '1');
    const currentSort = searchParams.get('sort_by') || 'relevant';
    const searchQuery = searchParams.get('search');

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                let response;
                const params = {
                    page: currentPage,
                    sort_by: currentSort
                };

                if (categorySlug === 'search' && searchQuery) {
                    response = await searchCatalog(searchQuery, params);
                } else {
                    response = await getCatalog(categorySlug || 'all', params);
                }

                setProducts(response.results);
                setPageCount(Math.ceil(response.count / 12));
            } catch (err) {
                console.error("Catalog fetch failed", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [categorySlug, currentPage, currentSort, searchQuery]);

    const handleSortChange = (newSort) => {
        setSearchParams({ ...Object.fromEntries(searchParams), sort_by: newSort, page: 1 });
    };

    const getPageTitle = () => {
        if (categorySlug === 'search') return `Results for "${searchQuery}"`;
        return UI_TEXT.catalog.page_titles[categorySlug] || UI_TEXT.catalog.page_titles.all;
    };

    return (
        <div className="bg-pageBg min-h-screen pt-48 pb-24 px-8 md:px-16 text-primary">
            <Helmet>
                <title>{`${getPageTitle()} | GLADIUS Collection`}</title>
                <meta name="description" content={`Explore our ${getPageTitle()} collection at GLADIUS. Find your signature luxury fragrance.`} />
            </Helmet>
            <div className="max-w-[1400px] mx-auto">
                <header className="flex flex-col md:flex-row justify-between items-center mb-24 border-b border-[#F5F5F5] pb-12 gap-8">
                    <div className="text-center md:text-left">
                        <span className="text-[10px] uppercase tracking-[0.4em] text-[#777777] block mb-4">Collection</span>
                        <h1 className="text-4xl md:text-5xl font-serif italic tracking-tight">{getPageTitle()}</h1>
                    </div>
                    
                    <div className="flex items-center gap-12">
                        <div className="flex items-center gap-4">
                            <span className="text-[10px] uppercase tracking-[0.2em] text-[#777777]">Sort by</span>
                            <select 
                                className="bg-transparent border-none text-[10px] uppercase tracking-[0.2em] focus:outline-none cursor-pointer"
                                value={currentSort}
                                onChange={(e) => handleSortChange(e.target.value)}
                            >
                                <option value="relevant">Default</option>
                                <option value="on_sale">Exclusive Offers</option>
                                <option value="HighestPrice">Price: High to Low</option>
                                <option value="LowestPrice">Price: Low to High</option>
                            </select>
                        </div>
                    </div>
                </header>

                <AnimatePresence mode="wait">
                    {loading ? (
                        <motion.div 
                            key="loading"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-12"
                        >
                            {[...Array(8)].map((_, i) => (
                                <div key={i} className="animate-pulse">
                                    <div className="aspect-[3/4] bg-cardBg mb-8" />
                                    <div className="h-4 w-1/3 bg-cardBg mx-auto mb-4" />
                                    <div className="h-3 w-1/2 bg-cardBg mx-auto mb-4" />
                                    <div className="h-4 w-1/4 bg-cardBg mx-auto" />
                                </div>
                            ))}
                        </motion.div>
                    ) : products.length > 0 ? (
                        <motion.div 
                            key="grid"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-12 md:gap-y-16"
                        >
                            {products.map(product => (
                                <ProductCard 
                                    key={product.id}
                                    id={product.id}
                                    name={product.name}
                                    brand={product.brand_name}
                                    price={`${product.price} m.`}
                                    image={`http://localhost:8000${product.image}`}
                                />
                            ))}
                        </motion.div>
                    ) : (
                        <div className="py-24 text-center font-serif italic text-2xl text-secondary">
                            No pieces found in this collection.
                        </div>
                    )}
                </AnimatePresence>

                {pageCount > 1 && (
                    <div className="mt-32 flex justify-center gap-8 border-t border-[#F5F5F5] pt-12 text-[10px] uppercase tracking-[0.4em] font-light">
                        <button 
                            disabled={currentPage === 1}
                            onClick={() => setSearchParams({ ...Object.fromEntries(searchParams), page: currentPage - 1 })}
                            className="disabled:opacity-20 hover:text-accent transition-colors"
                        >
                            Previous
                        </button>
                        <div className="flex gap-4">
                            {[...Array(pageCount)].map((_, i) => (
                                <button 
                                    key={i + 1}
                                    onClick={() => setSearchParams({ ...Object.fromEntries(searchParams), page: i + 1 })}
                                    className={currentPage === i + 1 ? 'font-medium text-accent border-b border-accent' : 'hover:text-accent'}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>
                        <button 
                            disabled={currentPage === pageCount}
                            onClick={() => setSearchParams({ ...Object.fromEntries(searchParams), page: currentPage + 1 })}
                            className="disabled:opacity-20 hover:text-accent transition-colors"
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Catalog;
