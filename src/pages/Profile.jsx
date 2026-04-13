import React, { useEffect, useState } from 'react';
import { getProfile, updateProfile, logout } from '../api/auth';
import { useAuthStore } from '../store/authStore';
import { motion, AnimatePresence } from 'framer-motion';

const Profile = () => {
    const { setUser } = useAuthStore();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        phone_number: '',
        email: ''
    });

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const data = await getProfile();
                setProfile(data);
                setFormData({
                    first_name: data.first_name || '',
                    last_name: data.last_name || '',
                    phone_number: data.phone_number || '',
                    email: data.email || ''
                });
            } catch (err) {
                console.error("Profile fetch failed", err);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const handleUpdate = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const updated = await updateProfile(formData);
            setProfile(updated);
        } catch (err) {
            console.error("Update failed", err);
        } finally {
            setSaving(false);
        }
    };

    const handleLogout = async () => {
        try {
            await logout();
            setUser(null);
            window.location.href = '/login';
        } catch (err) {
            console.error("Logout failed", err);
        }
    };

    if (loading) return (
      <div className="h-screen w-full flex items-center justify-center bg-white">
        <div className="text-sm tracking-[0.4em] uppercase font-light animate-pulse">Gladius</div>
      </div>
    );

    if (!profile) return null;

    return (
        <div className="bg-white min-h-screen pt-48 pb-24 px-8 md:px-16">
            <div className="max-w-[1400px] mx-auto overflow-hidden">
                <header className="flex flex-col md:flex-row justify-between items-end border-b border-[#F5F5F5] pb-12 mb-24 gap-8">
                    <div>
                        <span className="text-[10px] uppercase tracking-[0.4em] text-[#777777] block mb-4">Discovery Profile</span>
                        <h1 className="text-5xl md:text-6xl font-serif italic tracking-tighter italic">Welcome back, {profile.username}</h1>
                    </div>
                    <button 
                      onClick={handleLogout} 
                      className="text-[10px] uppercase tracking-[0.4em] text-red-800 border-b border-white hover:border-red-800 transition-all duration-500 italic font-medium pb-2"
                    >
                      Sign Out
                    </button>
                </header>
                
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-32">
                    {/* Left: Settings */}
                    <motion.section 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.2 }}
                        className="bg-white border border-[#F5F5F5] p-12 md:p-16 h-fit shadow-sm"
                    >
                        <h2 className="text-2xl font-serif italic tracking-wide mb-12">Personal Credentials</h2>
                        <form className="flex flex-col gap-12" onSubmit={handleUpdate}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                <div className="flex flex-col gap-3">
                                    <label className="text-[10px] uppercase tracking-[0.3em] text-[#777777] italic font-medium">First Name</label>
                                    <input 
                                        className="bg-transparent border-b border-[#F5F5F5] pb-3 text-[11px] tracking-[0.1em] focus:border-accent outline-none transition-colors italic font-light"
                                        value={formData.first_name}
                                        onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                                    />
                                </div>
                                <div className="flex flex-col gap-3">
                                    <label className="text-[10px] uppercase tracking-[0.3em] text-[#777777] italic font-medium">Last Name</label>
                                    <input 
                                        className="bg-transparent border-b border-[#F5F5F5] pb-3 text-[11px] tracking-[0.1em] focus:border-accent outline-none transition-colors italic font-light"
                                        value={formData.last_name}
                                        onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                                    />
                                </div>
                                <div className="flex flex-col gap-3">
                                    <label className="text-[10px] uppercase tracking-[0.3em] text-[#777777] italic font-medium">Phone</label>
                                    <input 
                                        className="bg-transparent border-b border-[#F5F5F5] pb-3 text-[11px] tracking-[0.1em] focus:border-accent outline-none transition-colors italic font-light"
                                        value={formData.phone_number}
                                        onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
                                    />
                                </div>
                                <div className="flex flex-col gap-3 opacity-40">
                                    <label className="text-[10px] uppercase tracking-[0.3em] text-[#777777] italic font-medium">Email (Private)</label>
                                    <input 
                                        className="bg-transparent border-b border-[#F5F5F5] pb-3 text-[11px] tracking-[0.1em] cursor-not-allowed italic font-light"
                                        value={formData.email}
                                        disabled
                                    />
                                </div>
                            </div>
                            <button 
                              type="submit" 
                              disabled={saving}
                              className="w-full md:w-fit px-16 py-5 bg-[#111111] text-white text-[11px] uppercase tracking-[0.4em] font-medium hover:bg-black transition-all duration-700 disabled:opacity-30 self-end"
                            >
                                {saving ? 'Securing...' : 'Amend Profile'}
                            </button>
                        </form>
                    </motion.section>

                    {/* Right: Order History */}
                    <motion.section 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.2, delay: 0.3 }}
                    >
                        <h2 className="text-2xl font-serif italic tracking-wide mb-12 pl-4">Order History</h2>
                        <div className="flex flex-col gap-8">
                            {profile.orders && profile.orders.length > 0 ? (
                                profile.orders.map(order => (
                                    <div key={order.id} className="bg-[#F5F5F5] p-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 group hover:bg-[#F0F0F0] transition-colors duration-700">
                                        <div>
                                            <span className="text-[10px] uppercase tracking-[0.4em] block mb-2 font-medium">Order Identification #{order.id}</span>
                                            <p className="text-[11px] text-[#777777] font-light italic">{new Date(order.created_timestamp).toLocaleDateString()} / {order.status}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-lg font-serif italic mb-2">{order.total_price} m.</p>
                                            <span className="text-[10px] uppercase tracking-[0.2em] font-light text-[#777777]">{order.total_quantity} pieces selected</span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="bg-[#F5F5F5] p-16 text-center italic font-serif text-lg text-[#777777] h-48 flex items-center justify-center">
                                    No acquisitions recorded yet.
                                </div>
                            )}
                        </div>
                    </motion.section>
                </div>
            </div>
        </div>
    );
};

export default Profile;
