import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Home, Download } from 'lucide-react';
import confetti from 'canvas-confetti';
import { generateProfessionalPDF } from '../logic/ReportExporter';

const AssessmentReport = ({ record, onHome, autoDownload }) => {
    const report = record?.report;

    useEffect(() => {
        if (report?.overall > 5) {
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#64ffda', '#ffffff', '#112240']
            });
        }

        if (autoDownload && record) {
            handleDownload();
        }
    }, [record, autoDownload]);

    if (!record || !report) return null;

    const handleDownload = () => {
        generateProfessionalPDF(record);
    };

    return (
        <div className="min-h-screen bg-[#050B14] flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
            {/* Background Glows */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px]" />

            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-[#0A111F] p-12 max-w-lg w-full text-center border border-white/10 rounded-[2.5rem] relative"
            >
                {/* Branding inside the card for PDF */}
                <div className="absolute top-8 right-8 text-[8px] font-black text-slate-700 uppercase tracking-widest">
                    ShriTEK Official Assessment
                </div>

                <div className="w-24 h-24 mx-auto mb-6 bg-blue-500/10 rounded-full flex items-center justify-center border border-blue-500/30">
                    <CheckCircle size={48} className="text-blue-500" />
                </div>

                <h1 className="text-4xl font-bold mb-2 text-white">
                    {report.terminationReason ? "Assessment Terminated" : "Assessment Ready"}
                </h1>
                <p className="text-sm font-bold text-blue-400 uppercase tracking-[0.3em] mb-6">ShriTEK Innovations</p>
                <p className="text-slate-400 mb-8 leading-relaxed">
                    {report.terminationReason ? (
                        <span className="text-red-500 font-bold text-lg">{report.terminationReason}</span>
                    ) : (
                        <>
                            Hello <span className="text-white font-bold">{record.profile.name}</span>, your results are processed. <br />
                            Download the professional PDF for a full breakdown.
                        </>
                    )}
                </p>

                <div className="mb-10 p-6 bg-white/5 rounded-2xl border border-white/5">
                    <p className="text-sm uppercase tracking-widest text-slate-500 mb-2">Technical Index</p>
                    {report.terminationReason ? (
                        <div className="text-5xl font-black text-red-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.3)]">
                            FAIL
                        </div>
                    ) : (
                        <div className="text-6xl font-black text-blue-500 drop-shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                            {report.overall}<span className="text-2xl text-slate-500 font-normal">/10</span>
                        </div>
                    )}
                </div>

                {report.detailedFeedback && (
                    <div className="mb-10 text-left space-y-6">
                        <h3 className="text-xl font-black text-white border-l-4 border-blue-500 pl-4 mb-6">Strategy Summary</h3>

                        <div className="space-y-4">
                            <div className="bg-slate-900/40 p-5 rounded-2xl border border-white/5">
                                <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2">Key Strengths</p>
                                <ul className="space-y-1">
                                    {(report.detailedFeedback.technical || []).slice(0, 2).map((s, i) => (
                                        <li key={i} className="text-sm text-slate-300">• {s}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="text-center mt-4">
                                <p className="text-[10px] text-slate-500 italic">Full conversation log and scoring available in PDF report</p>
                            </div>
                        </div>
                    </div>
                )}
            </motion.div>

            <div className="flex flex-col gap-4 w-full max-w-lg mt-8 relative z-10">
                <button
                    onClick={handleDownload}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-3"
                >
                    <Download size={20} /> Download Professional PDF
                </button>
                <button
                    onClick={onHome}
                    className="w-full bg-white/5 hover:bg-white/10 text-white font-bold py-4 rounded-2xl border border-white/10 transition-all flex items-center justify-center gap-3"
                >
                    <Home size={20} /> Return to Portal
                </button>
            </div>
        </div>
    );
};

export default AssessmentReport;
