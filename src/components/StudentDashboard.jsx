import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, History, TrendingUp, ArrowLeft, Award, Clock, FileText } from 'lucide-react';
import { db } from '../logic/db';

const StudentDashboard = ({ onBack, currentUser, onViewReport }) => {
    const [history, setHistory] = useState([]);
    const [metrics, setMetrics] = useState({ avg: 0, count: 0, best: 0 });

    useEffect(() => {
        const loadHistory = async () => {
            if (!currentUser || !currentUser.email) return;
            try {
                const data = await db.getStudentReports(currentUser.email);
                setHistory(data.reverse());

                if (data.length > 0) {
                    const scores = data.map(r => r.report?.overall || 0);
                    setMetrics({
                        avg: (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1),
                        count: data.length,
                        best: Math.max(...scores)
                    });
                }
            } catch (e) {
                console.error("Dashboard data load failed:", e);
            }
        };
        loadHistory();
    }, [currentUser]);

    if (!currentUser) {
        return (
            <div className="h-screen w-full flex items-center justify-center bg-[#050B14]">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Loading Profile...</p>
                </div>
            </div>
        );
    }

    const ProgressChart = () => {
        if (history.length < 2) return (
            <div className="h-full flex items-center justify-center text-slate-500 text-sm border-2 border-dashed border-white/5 rounded-3xl">
                Complete more interviews to see progress trends.
            </div>
        );

        const data = [...history].reverse().map(r => r.report.overall);
        const max = 10;
        const height = 120;
        const width = 300;
        const points = data.map((d, i) => ({
            x: (i / (data.length - 1)) * width,
            y: height - (d / max) * height
        }));

        const pathData = `M ${points.map(p => `${p.x},${p.y}`).join(' L ')}`;

        return (
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
                <defs>
                    <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 0.3 }} />
                        <stop offset="100%" style={{ stopColor: '#3b82f6', stopOpacity: 0 }} />
                    </linearGradient>
                </defs>
                <path d={`${pathData} L ${width},${height} L 0,${height} Z`} fill="url(#grad)" />
                <path d={pathData} fill="none" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                {points.map((p, i) => (
                    <circle key={i} cx={p.x} cy={p.y} r="4" fill="#3b82f6" className="animate-pulse" />
                ))}
            </svg>
        );
    };

    return (
        <div className="min-h-screen bg-[#050B14] p-8 font-sans">
            <div className="max-w-6xl mx-auto">
                <header className="flex justify-between items-start mb-10">
                    <div>
                        <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-4 group">
                            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Portal
                        </button>
                        <h1 className="text-3xl font-black text-white flex items-center gap-3">
                            <LayoutDashboard className="text-blue-500" /> Student Progress
                        </h1>
                        <p className="text-slate-400 text-sm mt-1">ShriTEK Innovations Assessment Portfolio</p>
                    </div>

                    <div className="flex flex-col items-end gap-3">
                        <div className="text-right">
                            <p className="text-white font-bold">{currentUser.name}</p>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{currentUser.usn}</p>
                        </div>
                        <button
                            onClick={() => window.location.reload()}
                            className="bg-red-500/10 hover:bg-red-500/20 text-red-400 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border border-red-500/20"
                        >
                            Logout
                        </button>
                    </div>
                </header>

                {/* Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {[
                        { label: 'Avg Score', value: metrics.avg, icon: TrendingUp, color: 'text-emerald-400' },
                        { label: 'Interviews', value: metrics.count, icon: History, color: 'text-blue-400' },
                        { label: 'Best Performance', value: metrics.best, icon: Award, color: 'text-amber-400' }
                    ].map((m, idx) => (
                        <div key={idx} className="bg-[#0A111F] p-6 rounded-3xl border border-white/5 flex items-center justify-between">
                            <div>
                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{m.label}</p>
                                <p className={`text-3xl font-black ${m.color}`}>{m.value}</p>
                            </div>
                            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center">
                                <m.icon className={m.color} size={24} />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Performance Graph */}
                    <div className="lg:col-span-8 bg-[#0A111F] p-8 rounded-[2.5rem] border border-white/5">
                        <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
                            <TrendingUp size={20} className="text-emerald-500" /> Improvement Graph
                        </h3>
                        <div className="h-[250px] w-full">
                            <ProgressChart />
                        </div>
                    </div>

                    {/* Recent History Sidebar */}
                    <div className="lg:col-span-4 bg-[#0A111F] p-8 rounded-[2.5rem] border border-white/5 flex flex-col">
                        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                            <History size={20} className="text-blue-500" /> Recent Files
                        </h3>
                        <div className="space-y-4 flex-1 overflow-y-auto max-h-[400px] pr-2 scrollbar-thin scrollbar-thumb-white/10">
                            {history.length === 0 ? (
                                <p className="text-slate-500 text-sm italic">No records found.</p>
                            ) : (
                                history.map((h, i) => (
                                    <div key={i} className="group p-4 bg-white/5 rounded-2xl border border-transparent hover:border-blue-500/30 transition-all flex flex-col">
                                        <div className="flex justify-between items-start mb-2">
                                            <p className="text-sm font-bold text-white uppercase">{h.profile.type}</p>
                                            <span className="text-xs font-black text-blue-400">{h.report.overall}/10</span>
                                        </div>
                                        <p className="text-[10px] text-slate-400 mb-4">
                                            {new Date(h.timestamp).toLocaleDateString()} • {h.profile.branch}
                                        </p>
                                        <div className="flex flex-col gap-2">
                                            <button
                                                onClick={() => onViewReport(h)}
                                                className="w-full py-2 bg-blue-600/10 hover:bg-blue-600 text-blue-400 hover:text-white rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all"
                                            >
                                                View Detailed Report
                                            </button>
                                            <button
                                                onClick={() => onViewReport(h, true)}
                                                className="w-full py-2 bg-emerald-600/10 hover:bg-emerald-600 text-emerald-400 hover:text-white rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all border border-emerald-600/20 hover:border-transparent"
                                            >
                                                Download PDF
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
