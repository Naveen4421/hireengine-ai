import React, { useState } from 'react';
import { Shield, Lock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminLogin = ({ onLogin, onBack }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Updated to accept both password variants
        if (username === 'admin' && (password === 'admin123' || password === 'admin@123')) {
            onLogin();
        } else {
            setError('Invalid credentials');
        }
    };

    return (
        <div className="min-h-screen bg-[#050B14] flex items-center justify-center p-4 font-sans relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-900/10 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-900/10 rounded-full blur-[120px]" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-sm rounded-[2rem] overflow-hidden shadow-2xl relative z-10"
            >
                {/* Top Section - Dark */}
                <div className="bg-[#0A111F] p-8 pb-10 text-center border-b border-white/5 relative">
                    <div className="w-16 h-16 bg-white rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-white/10">
                        {/* Logo Placeholder */}
                        <Shield className="text-[#050B14]" size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-1">Admin Access</h2>
                    <p className="text-[#8892b0] text-[10px] tracking-[0.2em] uppercase font-semibold">Management Portal</p>
                </div>

                {/* Bottom Section - White/Light */}
                <div className="bg-white p-8 pt-10">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[11px] font-bold text-[#8892b0] uppercase tracking-widest pl-1">Username</label>
                            <input
                                type="text"
                                placeholder="Enter admin username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-[#F3F4F6] border-none rounded-xl px-4 py-3.5 text-gray-800 placeholder-gray-400 text-sm focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[11px] font-bold text-[#8892b0] uppercase tracking-widest pl-1">Password</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-[#F3F4F6] border-none rounded-xl px-4 py-3.5 text-gray-800 placeholder-gray-400 text-sm focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                            />
                        </div>

                        {error && (
                            <p className="text-red-500 text-xs text-center font-medium bg-red-50 py-2 rounded-lg">{error}</p>
                        )}

                        <button
                            type="submit"
                            className="w-full bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-500/30 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
                        >
                            Authenticate <ArrowRight size={18} />
                        </button>
                    </form>
                </div>

                <button
                    onClick={onBack}
                    className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
                >
                    {/* Tiny close/back icon if needed, or just keep it clean */}
                </button>
            </motion.div>

            <div className="absolute bottom-8 left-0 right-0 text-center">
                <button onClick={onBack} className="text-[#8892b0] hover:text-white text-xs font-medium transition-colors">
                    Back to Home
                </button>
            </div>
        </div>
    );
};

export default AdminLogin;
