import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../api/auth';
import { motion } from 'framer-motion';

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirm_password: '',
        first_name: '',
        last_name: '',
        phone_number: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirm_password) {
            setError("The passwords entered do not correspond.");
            return;
        }
        setLoading(true);
        setError('');
        try {
            await registerUser(formData);
            navigate('/login?registered=true');
        } catch (err) {
            setError("Creation failed. Please review your information.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-pageBg min-h-screen flex items-center justify-center px-8 md:px-16 pt-48 pb-24">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2 }}
                className="w-full max-w-[640px] bg-cardBg border border-[#F5F5F5] p-16 md:p-24 shadow-sm"
            >
                <header className="flex flex-col items-center mb-16 text-center">
                    <h1 className="text-4xl font-serif italic tracking-wide mb-4">Create a Discovery Profile</h1>
                    <p className="text-[10px] uppercase tracking-[0.4em] text-[#777777] font-light">Join the Gladius Private Circle</p>
                </header>
                
                <form className="w-full grid grid-cols-1 md:grid-cols-2 gap-12" onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-3">
                        <label className="text-[10px] uppercase tracking-[0.3em] text-[#777777] italic font-medium">Username</label>
                        <input 
                            className="bg-transparent border-b border-[#F5F5F5] pb-3 text-[11px] tracking-[0.1em] focus:border-accent outline-none transition-colors italic font-light"
                            placeholder="Unique name..."
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            required
                        />
                    </div>
                    <div className="flex flex-col gap-3">
                        <label className="text-[10px] uppercase tracking-[0.3em] text-[#777777] italic font-medium">Email</label>
                        <input 
                            className="bg-transparent border-b border-[#F5F5F5] pb-3 text-[11px] tracking-[0.1em] focus:border-accent outline-none transition-colors italic font-light"
                            type="email"
                            placeholder="Personal address..."
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                        />
                    </div>
                    <div className="flex flex-col gap-3">
                        <label className="text-[10px] uppercase tracking-[0.3em] text-[#777777] italic font-medium">First Name</label>
                        <input 
                            className="bg-transparent border-b border-[#F5F5F5] pb-3 text-[11px] tracking-[0.1em] focus:border-accent outline-none transition-colors italic font-light"
                            placeholder="Your given name..."
                            value={formData.first_name}
                            onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                            required
                        />
                    </div>
                    <div className="flex flex-col gap-3">
                        <label className="text-[10px] uppercase tracking-[0.3em] text-[#777777] italic font-medium">Last Name</label>
                        <input 
                            className="bg-transparent border-b border-[#F5F5F5] pb-3 text-[11px] tracking-[0.1em] focus:border-accent outline-none transition-colors italic font-light"
                            placeholder="Your family name..."
                            value={formData.last_name}
                            onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                            required
                        />
                    </div>
                    <div className="flex flex-col gap-3">
                        <label className="text-[10px] uppercase tracking-[0.3em] text-[#777777] italic font-medium">Password</label>
                        <input 
                            className="bg-transparent border-b border-[#F5F5F5] pb-3 text-[11px] tracking-[0.1em] focus:border-accent outline-none transition-colors italic font-light"
                            type="password"
                            placeholder="Secret code..."
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                        />
                    </div>
                    <div className="flex flex-col gap-3">
                        <label className="text-[10px] uppercase tracking-[0.3em] text-[#777777] italic font-medium">Confirm Password</label>
                        <input 
                            className="bg-transparent border-b border-[#F5F5F5] pb-3 text-[11px] tracking-[0.1em] focus:border-accent outline-none transition-colors italic font-light"
                            type="password"
                            placeholder="Re-enter secret code..."
                            value={formData.confirm_password}
                            onChange={(e) => setFormData({ ...formData, confirm_password: e.target.value })}
                            required
                        />
                    </div>

                    {error && (
                        <p className="col-span-full text-[10px] uppercase tracking-[0.2em] text-red-800 font-medium italic border-l-2 border-red-800 pl-4">{error}</p>
                    )}
                    
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="col-span-full py-5 bg-[#111111] text-white text-[11px] uppercase tracking-[0.5em] font-medium hover:bg-black transition-all duration-700 disabled:opacity-30 mt-8"
                    >
                        {loading ? 'Creating Identity...' : 'Join Collections'}
                    </button>
                </form>
                
                <footer className="mt-16 text-center text-[10px] uppercase tracking-[0.4em] font-light text-[#777777]">
                    Already a member? <Link to="/login" className="text-accent border-b border-accent pb-1 hover:text-black hover:border-black transition-all duration-500 italic font-medium ml-4">Sign In</Link>
                </footer>
            </motion.div>
        </div>
    );
};

export default Register;
