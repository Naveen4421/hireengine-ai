import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Home } from 'lucide-react';
import confetti from 'canvas-confetti';

const AssessmentReport = ({ report, onHome }) => {

    useEffect(() => {
        if (report?.overall > 5) {
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#64ffda', '#ffffff', '#112240']
            });
        }
    }, [report]);

    if (!report) return null;

    return (
        <div className="min-h-screen bg-[#050B14] flex items-center justify-center p-6 relative overflow-hidden font-sans">
            {/* Background Glows */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px]" />
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="glass-card p-12 max-w-lg w-full text-center border-primary/20"
            >
                <div className="w-24 h-24 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center border border-primary/30">
                    <CheckCircle size={48} className="text-primary" />
                </div>

                <h1 className="text-4xl font-bold mb-2 text-white">Interview Complete</h1>
                <p className="text-text-muted mb-8">Thank you for your time. Your response has been recorded.</p>

                <div className="mb-10 p-6 bg-white/5 rounded-2xl border border-white/5">
                    <p className="text-sm uppercase tracking-widest text-text-muted mb-2">Final Score</p>
                    <div className="text-6xl font-black text-primary drop-shadow-[0_0_15px_rgba(100,255,218,0.3)]">
                        {report.overall}<span className="text-2xl text-text-muted font-normal">/10</span>
                    </div>
                </div>

                <p className="text-sm text-text-muted mb-8">
                    Your detailed performance report has been sent to the administration.
                </p>

                <button
                    onClick={onHome}
                    className="btn-primary w-full py-4 justify-center"
                >
                    <Home size={18} /> Return to Home
                </button>
            </motion.div>
        </div>
    );
};

export default AssessmentReport;
