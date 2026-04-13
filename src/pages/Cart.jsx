import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCart, removeFromCart } from '../api/cart';
import { useCartStore } from '../store/cartStore';
import { motion, AnimatePresence } from 'framer-motion';

const Cart = () => {
    const { items, totalItems, totalPrice, setCart } = useCartStore();
    const [loading, setLoading] = useState(true);

    const fetchCartData = async () => {
        setLoading(true);
        try {
            const data = await getCart();
            setCart(data);
        } catch (err) {
            console.error("Cart fetch failed", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCartData();
    }, []);

    const handleRemove = async (itemId) => {
        try {
            await removeFromCart(itemId);
            fetchCartData();
        } catch (err) {
            console.error("Remove from cart failed", err);
        }
    };

    if (loading && items.length === 0) return (
      <div className="h-screen w-full flex items-center justify-center bg-pageBg">
        <div className="text-sm tracking-[0.4em] uppercase font-light animate-pulse">Gladius</div>
      </div>
    );

    if (items.length === 0) {
        return (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-screen w-full flex flex-col items-center justify-center bg-pageBg px-8"
            >
                <h1 className="text-4xl md:text-6xl font-serif italic tracking-wide mb-12">Your selection is empty.</h1>
                <Link to="/catalog/all" className="text-[11px] uppercase tracking-[0.4em] font-medium border border-[#111111] px-12 py-5 hover:bg-[#111111] hover:text-white transition-all duration-700">
                    Discover Collections
                </Link>
            </motion.div>
        );
    }

    return (
        <div className="bg-pageBg min-h-screen pt-48 pb-24 px-8 md:px-16">
            <div className="max-w-[1400px] mx-auto">
                <header className="mb-24 flex justify-between items-end border-b border-[#F5F5F5] pb-12 overflow-hidden">
                    <div>
                        <span className="text-[10px] uppercase tracking-[0.4em] text-[#777777] block mb-4">Your Selection</span>
                        <h1 className="text-5xl md:text-6xl font-serif italic tracking-tighter italic">Shopping Bag ({totalItems})</h1>
                    </div>
                </header>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-32 items-start">
                    <div className="flex flex-col gap-12">
                        <AnimatePresence mode="popLayout">
                            {items.map((item) => (
                                <motion.div 
                                    key={item.item_id}
                                    layout
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="flex gap-12 items-center group pb-12 border-b border-[#F5F5F5]"
                                >
                                    <div className="w-32 aspect-[3/4] bg-cardBg overflow-hidden flex-none">
                                        <img 
                                          src={`http://localhost:8000${item.image}`} 
                                          alt={item.product_name} 
                                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                                        />
                                    </div>
                                    <div className="flex-1 flex flex-col gap-4">
                                        <div>
                                            <span className="text-[10px] uppercase tracking-[0.25em] text-[#777777] italic font-medium">{item.brand}</span>
                                            <h2 className="text-xl font-serif italic mt-2 tracking-tight">{item.product_name}</h2>
                                            <p className="text-[10px] uppercase tracking-[0.2em] font-light mt-2 text-[#777777]">{item.size_display} / Qty: {item.quantity}</p>
                                        </div>
                                        <button 
                                            className="text-[10px] uppercase tracking-[0.3em] font-medium text-accent hover:text-black transition-colors w-fit underline underline-offset-4"
                                            onClick={() => handleRemove(item.item_id)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                    <div className="text-lg font-serif italic pr-8">
                                        {item.unit_price} m.
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    <aside className="sticky top-48 bg-cardBg p-12 flex flex-col gap-12">
                        <h2 className="text-2xl font-serif italic tracking-wide">Summary</h2>
                        <div className="flex flex-col gap-6 text-[10px] uppercase tracking-[0.3em] font-light text-[#777777]">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>{totalPrice} m.</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span>Calculated at checkout</span>
                            </div>
                        </div>
                        <div className="h-[1px] bg-white" />
                        <div className="flex justify-between items-center text-xl font-serif italic">
                            <span>Estimates Total</span>
                            <span>{totalPrice} m.</span>
                        </div>
                        <Link to="/checkout">
                            <button className="w-full py-5 bg-[#111111] text-white text-[11px] uppercase tracking-[0.4em] font-medium hover:bg-black transition-all duration-500">
                                Secure Checkout
                            </button>
                        </Link>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default Cart;
