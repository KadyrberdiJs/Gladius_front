import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { login } from '../api/auth';
import { motion } from 'framer-motion';

const Login = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const next = searchParams.get('next') || '/';

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await login(formData);
            window.location.href = next; 
        } catch (err) {
            setError('The credentials entered do not match our records.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-pageBg min-h-screen flex items-center justify-center px-8 md:px-16 pt-32">
            <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="w-full max-w-[480px] bg-cardBg border border-[#F5F5F5] p-16 md:p-24 flex flex-col items-center shadow-sm"
            >
                <div className="mb-12">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="1">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                    </svg>
                </div>
                
                <h1 className="text-3xl md:text-4xl font-serif italic tracking-wide mb-12">Sign In</h1>
                
                <form className="w-full flex flex-col gap-12" onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-4">
                        <label className="text-[10px] uppercase tracking-[0.4em] text-[#777777] font-medium italic">Username</label>
                        <input 
                            className="bg-transparent border-b border-[#F5F5F5] pb-4 text-xs tracking-[0.1em] focus:border-accent outline-none transition-colors italic font-light"
                            placeholder="Enter your identification..."
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            required
                        />
                    </div>
                    
                    <div className="flex flex-col gap-4">
                        <label className="text-[10px] uppercase tracking-[0.4em] text-[#777777] font-medium italic">Password</label>
                        <input 
                            className="bg-transparent border-b border-[#F5F5F5] pb-4 text-xs tracking-[0.1em] focus:border-accent outline-none transition-colors italic font-light"
                            type="password"
                            placeholder="Your secret code..."
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                        />
                    </div>

                    {error && (
                        <p className="text-[10px] uppercase tracking-[0.2em] text-red-800 font-medium italic border-l-2 border-red-800 pl-4">{error}</p>
                    )}
                    
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full py-5 bg-[#111111] text-white text-[11px] uppercase tracking-[0.5em] font-medium hover:bg-black transition-all duration-700 disabled:opacity-30 mt-8"
                    >
                        {loading ? 'Authenticating...' : 'Proceed'}
                    </button>
                </form>
                
                <footer className="mt-16 flex flex-col items-center gap-4 text-[10px] uppercase tracking-[0.3em] font-light text-[#777777]">
                    <p>New to Gladius?</p>
                    <Link to="/register" className="text-accent border-b border-accent pb-1 hover:text-black hover:border-black transition-all duration-500 italic font-medium">
                        Create an Account
                    </Link>
                </footer>
            </motion.div>
        </div>
    );
};

export default Login;
