import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Video, VideoOff, MessageSquare, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { InterviewManager } from '../logic/InterviewEngine';

const InterviewRoom = ({ profile, onFinish }) => {
    const [manager] = useState(new InterviewManager(profile));
    const [currentQuestion, setCurrentQuestion] = useState(null);
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [isAITalking, setIsAITalking] = useState(false);
    const [timeLeft, setTimeLeft] = useState(parseInt(profile.duration) * 60);
    const [interviewEnded, setInterviewEnded] = useState(false);
    const videoRef = useRef(null);
    const recognitionRef = useRef(null);
    const timerRef = useRef(null);

    const isMountedRef = useRef(true);

    useEffect(() => {
        isMountedRef.current = true;

        // Initialize Camera
        navigator.mediaDevices.getUserMedia({ video: true, audio: true })
            .then(stream => {
                if (videoRef.current) videoRef.current.srcObject = stream;
            })
            .catch(err => console.error("Camera error:", err));

        // Initialize Speech Recognition
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = true;
            recognitionRef.current.interimResults = true;
            recognitionRef.current.onresult = (event) => {
                const text = Array.from(event.results)
                    .map(result => result[0].transcript)
                    .join('');
                setTranscript(text);

                // REAL-TIME INTERACTIVITY: Detect meta-queries instantly
                const lastTranscriptFragment = event.results[event.results.length - 1][0].transcript.toLowerCase();
                const metaKeywords = ["audible", "hear me", "see me", "visible", "repeat", "nervous"];

                if (metaKeywords.some(kw => lastTranscriptFragment.includes(kw))) {
                    // Avoid responding too frequently to the same fragment
                    if (!window.__lastMetaRespond || Date.now() - window.__lastMetaRespond > 5000) {
                        handleAskAI(text);
                        window.__lastMetaRespond = Date.now();
                    }
                }
            };
        }

        // Start with greeting
        speak(manager.getGreeting(), () => {
            handleNextQuestion();
        });

        // Timer Logic
        timerRef.current = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(timerRef.current);
                    endInterview();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => {
            isMountedRef.current = false;
            window.speechSynthesis.cancel();
            if (videoRef.current && videoRef.current.srcObject) {
                videoRef.current.srcObject.getTracks().forEach(track => track.stop());
            }
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, []);

    const speak = (text, callback) => {
        setIsAITalking(true);
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.onend = () => {
            if (!isMountedRef.current) return;
            setIsAITalking(false);
            if (callback) callback();
        };
        window.speechSynthesis.speak(utterance);
    };

    const handleNextQuestion = () => {
        if (interviewEnded) return;
        const q = manager.getNextQuestion();
        if (q) {
            setCurrentQuestion(q);
            speak(q.question, () => {
                startListening();
            });
        } else {
            endInterview();
        }
    };

    const endInterview = () => {
        if (interviewEnded) return;
        setInterviewEnded(true);
        clearInterval(timerRef.current);
        speak("The interview is now complete. Thank you for your time. Your report is being generated.", () => {
            onFinish(manager.generateReport());
        });
    };

    const startTimeRef = useRef(null);

    const startListening = () => {
        setTranscript('');
        setIsListening(true);
        startTimeRef.current = Date.now();
        if (recognitionRef.current) recognitionRef.current.start();
    };

    const stopListening = () => {
        setIsListening(false);
        if (recognitionRef.current) recognitionRef.current.stop();

        const duration = Date.now() - (startTimeRef.current || Date.now());
        manager.evaluateResponse(transcript, duration);
        setTimeout(handleNextQuestion, 1500);
    };

    const handleAskAI = (manualTranscript) => {
        const query = manualTranscript || transcript;
        if (!query) {
            speak("I'm listening. Please ask your question clearly.");
            return;
        }

        setIsListening(false);
        if (recognitionRef.current) recognitionRef.current.stop();

        const response = manager.getClarificationResponse(query);
        speak(response, () => {
            // Only clear transcript if it was a meta-query to avoid losing actual answer progress
            const isMeta = ["audible", "hear me", "see me", "visible"].some(kw => query.toLowerCase().includes(kw));
            if (isMeta) setTranscript('');
            startListening(); // Resume listening for the actual answer
        });
    };

    return (
        <div className="min-h-screen p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Interviewer & Question (8 cols) */}
            <div className="lg:col-span-8 space-y-8">
                <div className="glass-card aspect-video relative overflow-hidden flex items-center justify-center bg-slate-900">
                    <div className="absolute top-6 left-6 flex items-center gap-6">
                        <div className="flex items-center gap-3">
                            <div className="status-indicator"></div>
                            <span className="font-semibold text-accent">Interviewer Live</span>
                        </div>
                        <div className="h-4 w-px bg-glass-border"></div>
                        <div className="flex items-center gap-2 font-mono text-primary font-bold">
                            <span className="text-xs uppercase opacity-50">Time Left:</span>
                            <span>{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
                        </div>
                    </div>

                    <motion.div
                        animate={{ scale: isAITalking ? [1, 1.05, 1] : 1 }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="w-32 h-32 rounded-full bg-primary/20 flex items-center justify-center border-4 border-primary/30"
                    >
                        <MessageSquare size={48} className="text-primary" />
                    </motion.div>

                    <AnimatePresence>
                        {currentQuestion && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="absolute bottom-10 left-10 right-10 p-6 glass-card bg-black/40 border-primary/20"
                            >
                                <p className="text-xl font-medium leading-relaxed italic">
                                    "{currentQuestion.question}"
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="glass-card p-6 min-h-32">
                    <div className="flex items-center gap-2 mb-4 text-primary">
                        <Mic size={18} />
                        <span className="text-sm font-semibold uppercase tracking-wider">Spoken Response</span>
                    </div>
                    <p className="text-text-muted text-lg italic">
                        {transcript || (isListening ? "Listening..." : "Waiting for next question...")}
                    </p>
                </div>
            </div>

            {/* Right Column: User Feed (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
                <div className="glass-card aspect-[3/4] overflow-hidden relative shadow-2xl">
                    <video
                        ref={videoRef}
                        autoPlay
                        muted
                        className="w-full h-full object-cover grayscale-[20%]"
                    />
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                        <div className="bg-black/60 px-3 py-1 rounded-lg text-xs font-mono">USER_CAM_01</div>
                        <div className="flex gap-2">
                            <div className="p-2 bg-black/60 rounded-full cursor-pointer hover:bg-black/80"><MicOff size={16} /></div>
                            <div className="p-2 bg-black/60 rounded-full cursor-pointer hover:bg-black/80"><Video size={16} /></div>
                        </div>
                    </div>
                </div>

                <div className="glass-card p-6 bg-primary/5 border-primary/10">
                    <h3 className="flex items-center gap-2 font-bold mb-4">
                        <ShieldCheck className="text-primary" size={20} /> Professional Etiquette
                    </h3>
                    <ul className="text-sm space-y-3 text-text-muted">
                        <li className="flex items-start gap-2">• Maintain consistent eye contact</li>
                        <li className="flex items-start gap-2">• Keep your background professional</li>
                        <li className="flex items-start gap-2">• Speak clearly and at a moderate pace</li>
                    </ul>
                </div>

                {isListening && (
                    <div className="space-y-3">
                        <button
                            onClick={handleAskAI}
                            className="btn-primary w-full py-4 bg-slate-700 hover:bg-slate-600 border border-slate-500/50"
                        >
                            Ask AI / Clarify <MessageSquare size={18} />
                        </button>
                        <button
                            onClick={stopListening}
                            className="btn-primary w-full py-4 bg-accent hover:bg-emerald-600 shadow-accent/20"
                        >
                            Submit Answer
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default InterviewRoom;
