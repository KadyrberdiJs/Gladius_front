import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams } from 'react-router-dom';
import { getProductDetail } from '../api/products';
import { addToCart } from '../api/cart';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '../store/cartStore';

const ProductDetail = () => {
    const { productId } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedVariant, setSelectedVariant] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [adding, setAdding] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const setCart = useCartStore(state => state.setCart);

    useEffect(() => {
        const fetchProduct = async () => {
            setLoading(true);
            try {
                const data = await getProductDetail(productId);
                setProduct(data);
                if (data.variants && data.variants.length > 0) {
                    setSelectedVariant(data.variants[0]);
                }
            } catch (err) {
                console.error("Product detail fetch failed", err);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [productId]);

    const handleAddToCart = async () => {
        if (!selectedVariant) return;
        setMessage({ type: '', text: '' });
        
        if (quantity > selectedVariant.stock_quantity) {
            setMessage({ type: 'error', text: 'Not enough in stock.' });
            return;
        }

        setAdding(true);
        try {
            await addToCart({
                product_id: productId,
                size_ml: selectedVariant.size_ml,
                quantity: quantity
            });
            setMessage({ type: 'success', text: 'Added to Selection successfully.' });
            
            // Reload after short delay so user sees message
            setTimeout(() => {
                window.location.reload(); 
            }, 1000);
        } catch (err) {
            console.error("Add to cart failed", err);
            setMessage({ type: 'error', text: 'Failed to add item. Please try again.' });
        } finally {
            setAdding(false);
        }
    };

    if (loading && !product) return (
      <div className="h-screen w-full flex items-center justify-center bg-pageBg">
        <div className="text-sm tracking-[0.4em] uppercase font-light animate-pulse text-primary">Gladius</div>
      </div>
    );

    if (!product) return <div className="h-screen w-full flex items-center justify-center font-serif text-2xl italic">Product not found.</div>;

    return (
        <div className="bg-pageBg min-h-screen pt-48 pb-24 px-8 md:px-16 text-primary">
            <Helmet>
                <title>{`${product.name} | ${product.brand_name} | GLADIUS`}</title>
                <meta name="description" content={product.description?.slice(0, 160) || `Buy ${product.name} from ${product.brand_name} at GLADIUS.`} />
            </Helmet>
            <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
                
                {/* Left: Full Height Image Area */}
                <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    className="relative aspect-[3/4] bg-cardBg overflow-hidden max-w-md lg:max-w-lg mx-auto w-full max-h-[80vh]"
                >
                    <img 
                      src={`http://localhost:8000${product.image}`} 
                      alt={product.name} 
                      decoding="async"
                      fetchPriority="high"
                      className="w-full h-full object-contain p-4"
                    />
                </motion.div>

                {/* Right: Info Area with Generous Spacing */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="flex flex-col gap-12"
                >
                    <header>
                        <span className="text-[10px] uppercase tracking-[0.4em] text-secondary block mb-4 italic font-medium">{product.brand_name}</span>
                        <h1 className="text-5xl md:text-6xl font-serif italic tracking-tighter mb-8">{product.name}</h1>
                        <div className="flex items-center gap-4">
                            {selectedVariant && selectedVariant.sell_price && parseFloat(selectedVariant.sell_price) < parseFloat(selectedVariant.price) ? (
                                <>
                                    <span className="text-2xl font-medium text-accent tracking-tight">{selectedVariant.sell_price} m.</span>
                                    <span className="text-xl font-light text-secondary tracking-tight line-through">{selectedVariant.price} m.</span>
                                </>
                            ) : (
                                <span className="text-2xl font-light text-primary tracking-tight">
                                    {selectedVariant ? selectedVariant.price : product.price} m.
                                </span>
                            )}
                        </div>
                    </header>

                    <div className="w-16 h-[1px] bg-accent" />

                    <article>
                        <p className="text-sm md:text-base text-secondary leading-relaxed font-light italic mb-12 max-w-[500px]">
                            {product.description || "Discover the essence of pure luxury. Every note is carefully curated to reflect the invisible language of elegance and mystery."}
                        </p>
                        
                        <div className="flex gap-4 items-center">
                            <span className="text-[10px] uppercase tracking-[0.2em] text-secondary">Collection:</span>
                            <span className="text-[10px] uppercase tracking-[0.2em] font-medium">{product.category_name}</span>
                        </div>
                    </article>

                    {/* Size Selector as Minimal Buttons */}
                    <div className="flex flex-col gap-6">
                        <span className="text-[10px] uppercase tracking-[0.4em] font-light">Select Size</span>
                        <div className="flex flex-wrap gap-4 underline-offset-8">
                            {product.variants?.map((variant) => (
                                <button 
                                    key={variant.id}
                                    onClick={() => setSelectedVariant(variant)}
                                    className={`px-8 py-3 border border-gray-300 text-[10px] uppercase tracking-[0.2em] transition-all duration-300 ${
                                        selectedVariant?.id === variant.id 
                                        ? 'bg-primary text-white border-primary' 
                                        : 'hover:border-accent text-primary'
                                    }`}
                                >
                                    {variant.size_ml}ml
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Quantity & Buy Action */}
                    <div className="flex flex-col gap-8 mt-12 pb-24">
                        <div className="flex items-center gap-12 text-[10px] tracking-[0.2em] uppercase font-light">
                            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="hover:text-accent font-bold text-xl">–</button>
                            <span className="text-base font-medium">{quantity}</span>
                            <button onClick={() => setQuantity(quantity + 1)} className="hover:text-accent font-bold text-xl">+</button>
                        </div>
                        
                        <button 
                            onClick={handleAddToCart}
                            disabled={adding}
                            className="w-full max-w-[400px] py-5 bg-primary text-pageBg text-[11px] uppercase tracking-[0.3em] font-medium hover:bg-black/90 transition-colors disabled:opacity-30"
                        >
                            {adding ? 'Securing Item...' : 'Add to Selection'}
                        </button>

                        {message.text && (
                            <p className={`text-[10px] uppercase tracking-[0.2em] font-medium italic mt-2 ${message.type === 'error' ? 'text-red-800' : 'text-green-800'}`}>
                                {message.text}
                            </p>
                        )}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ProductDetail;
