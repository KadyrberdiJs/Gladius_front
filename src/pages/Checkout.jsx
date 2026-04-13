import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createOrder } from '../api/orders';
import { motion } from 'framer-motion';
import { useCartStore } from '../store/cartStore';

const Checkout = () => {
    const navigate = useNavigate();
    const { items, clearCart } = useCartStore();
    const [formData, setFormData] = useState({
        phone_number: '',
        requires_delivery: true,
        delivery_address: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (items.length === 0) {
            setMessage({ type: 'error', text: 'Your selection is empty.' });
            return;
        }
        setLoading(true);
        setMessage({ type: '', text: '' });
        try {
            await createOrder(formData);
            clearCart();
            setMessage({ type: 'success', text: 'Order secured successfully. Redirecting...' });
            setTimeout(() => {
                navigate('/profile');
            }, 1500);
        } catch (err) {
            console.error("Order creation failed", err);
            setMessage({ type: 'error', text: 'There was an issue securing your order. Items might be unavailable.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-pageBg min-h-screen pt-48 pb-24 px-8 md:px-16 flex items-center justify-center text-primary">
            <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2 }}
                className="w-full max-w-[640px] bg-cardBg border border-[#F5F5F5] p-16 md:p-24 shadow-sm"
            >
                <header className="flex flex-col items-center mb-16 text-center">
                    <h1 className="text-4xl font-serif italic tracking-wide mb-4 italic">Confirm Selection</h1>
                    <p className="text-[10px] uppercase tracking-[0.4em] text-[#777777] font-light">Secure Your Acquisition</p>
                </header>

                <div className="w-16 h-[1px] bg-accent mx-auto mb-16" />
                
                <form className="w-full flex flex-col gap-16" onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-4">
                        <label className="text-[10px] uppercase tracking-[0.3em] text-[#777777] italic font-medium">Telephone Identification</label>
                        <input 
                            className="bg-transparent border-b border-[#F5F5F5] pb-4 text-[11px] tracking-[0.2em] focus:border-accent outline-none transition-colors italic font-light"
                            placeholder="+9936..."
                            value={formData.phone_number}
                            onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
                            required
                        />
                    </div>
                    
                    <div className="flex flex-col gap-4">
                        <label className="flex items-center gap-4 cursor-pointer text-[10px] uppercase tracking-[0.2em] font-light">
                            <input 
                                type="checkbox"
                                checked={formData.requires_delivery}
                                className="w-4 h-4 accent-[#111111]"
                                onChange={(e) => setFormData({ ...formData, requires_delivery: e.target.checked })}
                            />
                            Request Home Delivery
                        </label>
                    </div>

                    {formData.requires_delivery && (
                        <motion.div 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            transition={{ duration: 0.5 }}
                            className="flex flex-col gap-4"
                        >
                            <label className="text-[10px] uppercase tracking-[0.3em] text-[#777777] italic font-medium">Delivery Address</label>
                            <textarea 
                                className="bg-transparent border-b border-[#F5F5F5] pb-4 text-[11px] tracking-[0.1em] focus:border-accent outline-none transition-colors italic font-light min-h-[80px]"
                                placeholder="Ashgabat, ..."
                                value={formData.delivery_address}
                                onChange={(e) => setFormData({ ...formData, delivery_address: e.target.value })}
                                required
                            />
                        </motion.div>
                    )}
                    
                    <div className="mt-8 border-t border-[#F5F5F5] pt-12 flex flex-col items-center">
                        <button 
                            type="submit" 
                            disabled={loading || items.length === 0}
                            className="w-full py-5 bg-primary text-pageBg text-[11px] uppercase tracking-[0.5em] font-medium hover:bg-black transition-all duration-700 disabled:opacity-30"
                        >
                            {loading ? 'Securing Selection...' : 'Create Order'}
                        </button>
                        
                        {message.text && (
                            <p className={`text-[10px] uppercase tracking-[0.2em] font-medium italic mt-6 ${message.type === 'error' ? 'text-red-800' : 'text-green-800'}`}>
                                {message.text}
                            </p>
                        )}
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default Checkout;
