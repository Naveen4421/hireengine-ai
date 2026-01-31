import React from 'react';
import { motion } from 'framer-motion';
import { User, BookOpen, LayoutDashboard, LogOut, ArrowRight, ShieldCheck, Clock } from 'lucide-react';

const StudentPortal = ({ currentUser, onStartInterview, onViewDashboard, onLogout }) => {
    return (
        <div className="min-h-screen bg-[#050B14] flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
            {/* Background Glows */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-blue-600/5 rounded-full blur-[120px]" />

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative z-10 w-full max-w-5xl text-center mb-12"
            >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6 shadow-xl">
                    <User size={12} /> Student Portal Active
                </div>
                <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">
                    Welcome back, <span className="text-blue-500">{currentUser?.name.split(' ')[0]}</span>
                </h1>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                    Select your assessment path below. Your profile data is synced and ready.
                </p>
            </motion.div>

            <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* HR Interview Card */}
                <motion.div
                    whileHover={{ y: -5 }}
                    onClick={() => onStartInterview('HR')}
                    className="group cursor-pointer bg-[#0A111F] border border-white/5 hover:border-emerald-500/50 rounded-[2rem] p-8 transition-all duration-300 shadow-2xl flex flex-col items-center text-center h-full relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <User size={120} className="text-emerald-500" />
                    </div>
                    <div className="w-14 h-14 bg-emerald-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/20 z-10">
                        <User className="text-white" size={28} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2 z-10">HR Interview</h3>
                    <p className="text-slate-400 text-sm mb-6 flex-1 z-10">Behavioral screening, soft skills, and leadership assessment.</p>
                    <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-widest group-hover:text-emerald-300 z-10">
                        Begin Now <ArrowRight size={14} />
                    </div>
                </motion.div>

                {/* Technical Interview Card */}
                <motion.div
                    whileHover={{ y: -5 }}
                    onClick={() => onStartInterview('Coding')}
                    className="group cursor-pointer bg-[#0A111F] border border-white/5 hover:border-blue-500/50 rounded-[2rem] p-8 transition-all duration-300 shadow-2xl flex flex-col items-center text-center h-full relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <BookOpen size={120} className="text-blue-500" />
                    </div>
                    <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/20 z-10">
                        <BookOpen className="text-white" size={28} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2 z-10">Technical Round</h3>
                    <p className="text-slate-400 text-sm mb-6 flex-1 z-10">Core technical skills, problem solving, and language expertise.</p>
                    <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-widest group-hover:text-blue-300 z-10">
                        Begin Now <ArrowRight size={14} />
                    </div>
                </motion.div>

                {/* Dashboard Card */}
                <motion.div
                    whileHover={{ y: -5 }}
                    onClick={onViewDashboard}
                    className="group cursor-pointer bg-[#0A111F] border border-white/5 hover:border-indigo-500/50 rounded-[2rem] p-8 transition-all duration-300 shadow-2xl flex flex-col items-center text-center h-full relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <LayoutDashboard size={120} className="text-indigo-500" />
                    </div>
                    <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/20 z-10">
                        <LayoutDashboard className="text-white" size={28} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2 z-10">My Analytics</h3>
                    <p className="text-slate-400 text-sm mb-6 flex-1 z-10">Review your history, scores, and AI-driven growth metrics.</p>
                    <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-widest group-hover:text-indigo-300 z-10">
                        Open Dashboard <ArrowRight size={14} />
                    </div>
                </motion.div>
            </div>

            {/* Logout/Back Controls */}
            <div className="relative z-10 mt-12 flex items-center gap-8">
                <button
                    onClick={onLogout}
                    className="flex items-center gap-2 text-slate-500 hover:text-red-400 transition-colors text-xs font-black uppercase tracking-widest group"
                >
                    <LogOut size={14} className="group-hover:-translate-x-1 transition-transform" /> Logout Session
                </button>
            </div>

            <div className="absolute bottom-6 text-slate-600 text-[10px] font-bold uppercase tracking-[0.2em]">
                ShriTEK Innovations Assessment Environment
            </div>
        </div>
    );
};

export default StudentPortal;
