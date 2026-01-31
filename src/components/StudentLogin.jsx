import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Lock, Mail, ArrowRight, UserPlus, LogIn } from 'lucide-react';
import { db } from '../logic/db';

const StudentLogin = ({ onLogin, onBack }) => {
    const [mode, setMode] = useState('login'); // 'login' or 'signup'
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            if (mode === 'signup') {
                if (!formData.name || !formData.email || !formData.password) {
                    throw new Error("All fields are required");
                }
                const newUser = {
                    id: Date.now().toString(),
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                    usn: formData.usn,
                    branch: formData.branch,
                    semester: formData.semester
                };
                await db.registerUser(newUser);
                // Auto login after signup
                onLogin(newUser);
            } else {
                const user = await db.loginUser(formData.email, formData.password);
                if (user) {
                    onLogin(user);
                } else {
                    throw new Error("Invalid email or password");
                }
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#050B14] flex items-center justify-center p-6 relative overflow-hidden font-sans">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px]" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-10 max-w-md w-full border-blue-500/20 relative z-10"
            >
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-black text-white mb-2">
                        {mode === 'login' ? 'Welcome Back' : 'Create Account'}
                    </h2>
                    <p className="text-blue-400 font-bold uppercase tracking-[0.2em] text-[10px]">ShriTEK Innovations</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {mode === 'signup' && (
                        <>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                    <input
                                        type="text"
                                        required
                                        className="input-field pl-12 h-14"
                                        placeholder="John Doe"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">USN</label>
                                    <input
                                        type="text"
                                        required
                                        className="input-field h-14"
                                        placeholder="1BM20CS..."
                                        value={formData.usn}
                                        onChange={(e) => setFormData({ ...formData, usn: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Semester</label>
                                    <input
                                        type="text"
                                        required
                                        className="input-field h-14"
                                        placeholder="7"
                                        value={formData.semester}
                                        onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Branch</label>
                                <input
                                    type="text"
                                    required
                                    className="input-field h-14"
                                    placeholder="Computer Science"
                                    value={formData.branch}
                                    onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                                />
                            </div>
                        </>
                    )}

                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                            <input
                                type="email"
                                required
                                className="input-field pl-12 h-14"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                            <input
                                type="password"
                                required
                                className="input-field pl-12 h-14"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>
                    </div>

                    {error && (
                        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs font-bold text-center">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full py-4 justify-center shadow-lg shadow-blue-600/20 active:scale-95 transition-transform"
                    >
                        {loading ? 'Processing...' : (
                            <span className="flex items-center gap-2">
                                {mode === 'login' ? 'Sign In' : 'Create Account'} <ArrowRight size={18} />
                            </span>
                        )}
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <button
                        onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
                        className="text-slate-400 text-sm hover:text-white transition-colors"
                    >
                        {mode === 'login' ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
                    </button>
                </div>

                <div className="mt-6 border-t border-white/5 pt-6 text-center">
                    <button onClick={onBack} className="text-slate-500 text-xs hover:text-slate-300">
                        Cancel and return to home
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default StudentLogin;
