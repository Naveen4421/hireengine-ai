import React from 'react';
import { EyeOff, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const GazeWarning = ({ warningType, debugData }) => {
    return (
        <AnimatePresence>
            {warningType && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="fixed inset-0 z-50 pointer-events-none flex flex-col items-center justify-center"
                >
                    {/* Red Glow Vignette */}
                    <div className="absolute inset-0 bg-red-500/10 shadow-[inset_0_0_100px_rgba(220,38,38,0.5)] z-0" />

                    {/* Warning Card */}
                    <div className="bg-[#0A111F]/90 backdrop-blur-xl border border-red-500/50 p-8 rounded-[2rem] shadow-2xl z-10 text-center max-w-md transform translate-y-10">
                        <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                            <EyeOff size={32} className="text-red-500" />
                        </div>

                        <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-wide">
                            Focus Alert
                        </h3>

                        <p className="text-red-400 font-bold text-lg mb-4">
                            {warningType === 'NO_FACE' ? "Face Not Detected" : `You are ${warningType}`}
                        </p>

                        <div className="flex flex-col items-center justify-center gap-2">
                            <div className="flex items-center gap-2 text-slate-400 text-xs uppercase tracking-widest font-bold bg-white/5 py-2 px-4 rounded-lg">
                                <AlertTriangle size={14} />
                                Please look at the screen
                            </div>
                            {debugData && (
                                <p className="text-[10px] text-slate-500 font-mono mt-2">
                                    Debug Score: {debugData.score.toFixed(3)} | {debugData.gaze}
                                </p>
                            )}
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default GazeWarning;
