import React, { useState } from 'react';
import { ArrowRight, Clock, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const ProfileSetup = ({ onStart, onBack, currentUser, existingProfile }) => {
    const [profile, setProfile] = useState({
        name: existingProfile?.name || currentUser?.name || '',
        usn: existingProfile?.usn || currentUser?.usn || '',
        branch: existingProfile?.branch || currentUser?.branch || '',
        semester: existingProfile?.semester || currentUser?.semester || '',
        type: existingProfile?.type || 'HR',
        duration: existingProfile?.duration || '5'
    });
    const [error, setError] = useState('');

    const handleStart = () => {
        if (!profile.name || !profile.branch || !profile.semester) {
            setError('Please complete all mandatory fields.');
            return;
        }
        onStart(profile);
    };

    return (
        <div className="min-h-screen bg-[#050B14] flex items-center justify-center p-4 relative overflow-hidden font-sans">
            {/* Background Glows */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px]" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md relative z-10"
            >
                {/* Main Card */}
                <div className="bg-[#0A111F] border border-white/5 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                    {/* Top Accent Line */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />

                    {/* Header Pills */}
                    <div className="flex justify-center gap-3 mb-8">
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold tracking-wider uppercase">
                            <ShieldCheck size={12} /> Environment Secure
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold tracking-wider uppercase">
                            <Clock size={12} /> 5 Min Session
                        </div>
                    </div>

                    {/* Title */}
                    <div className="text-center mb-10">
                        <h1 className="text-3xl font-bold text-white mb-2">
                            Interview <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Prep</span>
                        </h1>
                        <p className="text-slate-400 text-sm">Review your details before beginning</p>
                    </div>

                    {/* Form */}
                    <div className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest pl-1">Full Name</label>
                            <input
                                type="text"
                                placeholder="Student Name"
                                value={profile.name}
                                readOnly={!!currentUser?.name}
                                onChange={e => setProfile({ ...profile, name: e.target.value })}
                                className={`w-full bg-[#111A2B] border border-slate-800 rounded-xl px-4 py-3.5 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all ${!!currentUser?.name ? 'opacity-60 cursor-not-allowed' : 'hover:border-slate-700'}`}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest pl-1">USN</label>
                            <input
                                type="text"
                                placeholder="Enter USN"
                                value={profile.usn}
                                readOnly={!!currentUser?.usn}
                                onChange={e => setProfile({ ...profile, usn: e.target.value })}
                                className={`w-full bg-[#111A2B] border border-slate-800 rounded-xl px-4 py-3.5 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-blue-500/50 transition-all ${!!currentUser?.usn ? 'opacity-60 cursor-not-allowed' : 'hover:border-slate-700'}`}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest pl-1">Branch</label>
                                <input
                                    type="text"
                                    placeholder="Branch"
                                    value={profile.branch}
                                    readOnly={!!currentUser?.branch}
                                    onChange={e => setProfile({ ...profile, branch: e.target.value })}
                                    className={`w-full bg-[#111A2B] border border-slate-800 rounded-xl px-4 py-3.5 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-blue-500/50 transition-all ${!!currentUser?.branch ? 'opacity-60 cursor-not-allowed' : 'hover:border-slate-700'}`}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest pl-1">Semester</label>
                                <input
                                    type="text"
                                    placeholder="Sem"
                                    value={profile.semester}
                                    readOnly={!!currentUser?.semester}
                                    onChange={e => setProfile({ ...profile, semester: e.target.value })}
                                    className={`w-full bg-[#111A2B] border border-slate-800 rounded-xl px-4 py-3.5 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-blue-500/50 transition-all ${!!currentUser?.semester ? 'opacity-60 cursor-not-allowed' : 'hover:border-slate-700'}`}
                                />
                            </div>
                        </div>

                        <div className="space-y-2 pt-2">
                            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest pl-1">Interview Type</label>
                            <div className="relative">
                                <select
                                    value={profile.type}
                                    onChange={e => setProfile({ ...profile, type: e.target.value })}
                                    className="w-full bg-[#111A2B] border border-slate-800 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-blue-500/50 appearance-none cursor-pointer hover:border-slate-700 transition-all"
                                >
                                    <option value="HR">HR Interview</option>
                                    <option value="Coding">Technical Interview</option>
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                                </div>
                            </div>
                        </div>

                        {error && (
                            <p className="text-red-400 text-xs text-center">{error}</p>
                        )}

                        <button
                            onClick={handleStart}
                            className="w-full bg-[#4F46E5] hover:bg-[#4338ca] text-white font-semibold py-4 rounded-xl mt-4 shadow-lg shadow-indigo-500/20 transition-all flex items-center justify-center gap-2 group"
                        >
                            Begin Assessment <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>

                <div className="text-center mt-6 flex flex-col gap-4">
                    <button onClick={onBack} className="text-slate-500 hover:text-white text-xs transition-colors">
                        Return to Portal
                    </button>
                </div>
            </motion.div >
        </div >
    );
};

export default ProfileSetup;
