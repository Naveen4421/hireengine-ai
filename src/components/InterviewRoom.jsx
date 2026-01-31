import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Video, VideoOff, Play, Square, Clock, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { InterviewManager } from '../logic/InterviewEngine';

const InterviewRoom = ({ profile, onFinish }) => {
    const [manager] = useState(new InterviewManager(profile));
    const [currentQuestion, setCurrentQuestion] = useState(null);
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [timeLeft, setTimeLeft] = useState(5 * 60); // 5 Minutes
    const [isThinking, setIsThinking] = useState(false); // AI State

    // Refs
    const videoRef = useRef(null);
    const recognitionRef = useRef(null);
    const timerRef = useRef(null);
    const startTimeRef = useRef(null);
    const isMountedRef = useRef(true);
    const isListeningRef = useRef(false); // Fix for stale closure
    const silenceTimerRef = useRef(null);

    // Sync ref
    useEffect(() => {
        isListeningRef.current = isListening;
    }, [isListening]);

    // 1. Initialization Effect (Runs ONCE)
    useEffect(() => {
        isMountedRef.current = true;

        // Camera Setup
        navigator.mediaDevices.getUserMedia({ video: true, audio: true })
            .then(stream => {
                if (videoRef.current) videoRef.current.srcObject = stream;
                // Start Interview once camera is ready
                speak(manager.getGreeting(), () => {
                    handleNextQuestion();
                    startTimer();
                });
            })
            .catch(err => console.error("Camera denied:", err));

        return () => {
            isMountedRef.current = false;
            window.speechSynthesis.cancel();
            if (timerRef.current) clearInterval(timerRef.current);
            if (recognitionRef.current) recognitionRef.current.stop();
            if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
        };
    }, []); // Empty dependency array ensures this runs strictly ONCE

    // 2. Speech Recognition Effect
    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) return;

        if (!recognitionRef.current) {
            const recognition = new SpeechRecognition();
            recognition.continuous = true;
            recognition.interimResults = true;
            recognition.lang = 'en-US';

            recognition.onresult = (event) => {
                const text = Array.from(event.results)
                    .map(result => result[0].transcript)
                    .join('');
                setTranscript(text);

            };

            recognition.onerror = (event) => {
                if (event.error !== 'no-speech') {
                    console.error("Speech error", event.error);
                }
            };

            recognition.onend = () => {
                // Check REF, not state, to avoid stale closure
                if (isListeningRef.current && isMountedRef.current) {
                    console.log("Mic stopped unexpectedly, restarting...");
                    try { recognition.start(); } catch (e) { }
                }
            };

            recognitionRef.current = recognition;
        }
    }, []); // Run once to setup

    const startTimer = () => {
        if (timerRef.current) clearInterval(timerRef.current);
        setTimeLeft(300); // Reset to 5 minutes per question
        timerRef.current = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(timerRef.current);
                    // Time up for this question -> Auto submit or move next?
                    // For now, let's auto-submit what we have or skip
                    stopListeningAndSubmit();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    };

    const handleSkip = () => {
        if (isListening) {
            // Stop mic but don't evaluate (or evaluate as skipped/empty)
            setIsListening(false);
            if (recognitionRef.current) recognitionRef.current.stop();
        }
        window.speechSynthesis.cancel();

        // Log as skipped
        manager.skipQuestion(); // We need to add this method to engine
        handleNextQuestion();
    };

    const handleSubmitClick = () => {
        if (isListening) {
            stopListeningAndSubmit();
        } else {
            // force proceed even if mic is off
            window.speechSynthesis.cancel();
            stopListeningAndSubmit();
        }
    };

    const speak = (text, callback) => {
        if (!isMountedRef.current) return;
        window.speechSynthesis.cancel();
        setIsThinking(false);
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.1; // Slightly faster natural pae
        utterance.pitch = 1.0;

        utterance.onstart = () => {
            // Ensure we are NOT listening while AI speaks to avoid self-captioning
            if (recognitionRef.current) recognitionRef.current.stop();
            setIsListening(false);
        };

        utterance.onend = () => {
            if (isMountedRef.current && callback) callback();
        };
        window.speechSynthesis.speak(utterance);
    };

    const handleNextQuestion = () => {
        const q = manager.getNextQuestion();
        if (q) {
            setCurrentQuestion(q);
            setTranscript('');
            startTimer(); // Reset timer for new question
            speak(q.question, () => {
                startListening();
            });
        } else {
            endInterview("All Questions Completed");
        }
    };

    const startListening = () => {
        setIsListening(true);
        startTimeRef.current = Date.now();
        // Small delay to ensure mic is clear
        setTimeout(() => {
            if (recognitionRef.current) {
                try { recognitionRef.current.start(); } catch (e) { }
            }
        }, 200);
    };

    // Silence Detection Effect
    useEffect(() => {
        if (!isListening || !transcript) return;

        // Clear existing timer
        if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);

        const lowerTranscript = transcript.toLowerCase();

        // Fast-track for clarification questions
        if (lowerTranscript.includes("audible") || lowerTranscript.includes("hear me")) {
            silenceTimerRef.current = setTimeout(() => {
                console.log("Clarification detected. Interrupting...");
                handleSubmitClick();
            }, 1500); // Fast response for checks
            return;
        }

        // Standard Auto-Advance (10 seconds gap)
        if (transcript.split(' ').length > 2) {
            silenceTimerRef.current = setTimeout(() => {
                console.log("Silence detected (10s). Auto-submitting...");
                handleSubmitClick();
            }, 10000); // 10s silence as requested
        }

        return () => {
            if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
        };
    }, [transcript, isListening]);

    const stopListeningAndSubmit = () => {
        if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
        if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);

        setIsListening(false);
        setIsThinking(true);
        if (recognitionRef.current) recognitionRef.current.stop();

        // 1. Check for clarifications (e.g. "Am I audible?")
        const clarification = manager.getClarificationResponse(transcript);
        if (clarification) {
            speak(clarification, () => {
                // Restart listening for the ACTUAL answer
                setIsThinking(false);
                setTranscript('');
                startListening();
            });
            return; // STOP HERE - Do not advance to next question
        }

        // 2. Normal Handling - Evaluate and Finish Question
        const duration = Date.now() - (startTimeRef.current || Date.now());
        manager.evaluateResponse(transcript, duration);
        setTimeout(handleNextQuestion, 1000);
    };

    const endInterview = (reason) => {
        window.speechSynthesis.cancel(); // Stop talking immediately
        if (recognitionRef.current) recognitionRef.current.stop();
        // Save what we have
        onFinish(manager.generateReport());
    };

    // Format time
    const mins = Math.floor(timeLeft / 60);
    const secs = (timeLeft % 60).toString().padStart(2, '0');

    return (
        <div className="h-screen w-full bg-[#020610] overflow-hidden flex flex-col p-6 font-sans">

            {/* Header */}
            <header className="flex justify-between items-center mb-6 px-4 py-4 rounded-3xl bg-[#0A111F] border border-white/5">
                <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${isListening ? 'bg-red-500 animate-pulse' : 'bg-blue-500'}`} />
                    <span className="text-xs font-bold tracking-widest text-slate-300 uppercase">
                        {isListening ? "Student Speaking (Mic Active)" : "AI Assessor Speaking"}
                    </span>
                </div>

                <div className="bg-blue-600 px-6 py-2 rounded-xl text-white font-mono font-bold text-lg shadow-lg shadow-blue-600/20">
                    {mins}:{secs}
                </div>
            </header>

            <div className="flex-1 grid grid-cols-12 gap-6 min-h-0">
                {/* Main Content - Video & Captions (8 cols) */}
                <div className="col-span-8 flex flex-col gap-6">
                    {/* Video Feed */}
                    <div className="relative rounded-[2rem] overflow-hidden border-4 border-[#151f32] bg-black shadow-2xl group h-[450px]">
                        <video
                            ref={videoRef}
                            autoPlay
                            muted
                            className="w-full h-full object-cover transform scale-x-[-1]"
                        />

                        {/* Question Overlay (Prominent) */}
                        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-[90%] md:w-[80%] text-center pointer-events-none">
                            <div className="bg-black/70 backdrop-blur-xl px-8 py-4 rounded-2xl border border-white/10 shadow-2xl">
                                <p className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-1">Current Question</p>
                                <p className="text-white text-lg md:text-xl font-medium leading-relaxed">
                                    {currentQuestion ? currentQuestion.question : "Preparing Interview..."}
                                </p>
                            </div>
                        </div>

                        {/* Caption Overlay (Live) */}
                        <div className="absolute bottom-10 left-0 right-0 px-8 text-center pointer-events-none">
                            <AnimatePresence mode='wait'>
                                {(transcript || isListening) && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        className="inline-block bg-black/80 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10 max-w-3xl shadow-2xl"
                                    >
                                        <div className="flex items-center gap-2 mb-2 justify-center lg:justify-start">
                                            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                            <span className="text-emerald-400 text-[10px] font-bold uppercase tracking-widest">Live Caption</span>
                                        </div>
                                        <p className="text-white text-lg md:text-2xl font-medium leading-relaxed text-left">
                                            {transcript || <span className="text-slate-500 italic">Listening... speak clearly</span>}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Controls Bar */}
                    <div className="h-40 bg-[#0A111F] rounded-[2rem] border border-white/5 p-8 relative flex flex-col justify-center gap-4">
                        <div className="flex items-center justify-between mb-2">
                            <div className="text-[10px] font-bold tracking-[0.2em] text-blue-400 uppercase flex items-center gap-2">
                                <Mic size={12} /> Status
                            </div>
                            <div className="text-sm text-slate-400 font-medium">
                                {isListening ? "Listening..." : "Processing / Speaking..."}
                            </div>
                        </div>

                        {/* Controls */}
                        <div className="flex justify-end gap-4 mt-2">
                            <button
                                onClick={() => endInterview("User Requested Stop")}
                                className="px-6 py-4 rounded-xl font-bold text-sm text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all uppercase tracking-wider"
                            >
                                End Session
                            </button>

                            <button
                                onClick={handleSkip}
                                className="px-6 py-4 rounded-xl font-bold text-base text-slate-400 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 transition-all"
                            >
                                Skip Question
                            </button>

                            <button
                                onClick={handleSubmitClick}
                                className={`px-10 py-4 rounded-xl font-bold text-base transition-all flex items-center gap-3 shadow-lg hover:scale-105 active:scale-95 ${isListening
                                    ? "bg-emerald-500 hover:bg-emerald-400 text-black"
                                    : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                                    }`}
                            >
                                {isListening ? "Next Question" : "Next Question"} <span className="text-xl">→</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Sidebar (4 cols) */}
                <div className="col-span-4 flex flex-col gap-4">

                    {/* Platform Card */}
                    <div className="bg-[#0A111F] rounded-[2rem] p-8 border border-white/5">
                        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Platform</div>
                        <h2 className="text-2xl font-black text-white">ShriTEK Assessment</h2>
                    </div>

                    {/* Student Info */}
                    <div className="bg-[#101929] rounded-[2rem] p-8 border border-white/5">
                        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Student Profile</div>
                        <div className="text-xl font-bold text-white mb-1">{profile?.name || "Candidate"}</div>
                        <div className="text-sm text-slate-400 font-medium mb-4">{profile?.branch || "CSE"} • {profile?.semester || "Sem 1"}</div>

                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-bold">
                            {profile?.type === 'Coding' ? 'Technical Round' : 'HR Round'}
                        </div>
                    </div>

                    {/* Status Card */}
                    <div className="bg-[#080d19] rounded-[2rem] p-8 border border-blue-900/30 flex-1 relative overflow-hidden flex flex-col justify-end">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-[40px]" />

                        <div className="mb-auto">
                            <div className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-4">Live Analysis</div>
                            <div className="flex items-center gap-3 mb-2">
                                <div className={`w-2 h-2 rounded-full ${isThinking ? 'bg-yellow-400' : 'bg-emerald-400 animate-pulse'}`} />
                                <span className="text-lg font-bold text-white">
                                    {isThinking ? "Processing..." : "Active"}
                                </span>
                            </div>
                        </div>

                        <p className="text-xs text-slate-500 leading-relaxed border-t border-white/5 pt-4 mb-4">
                            System is recording responsiveness, keyword usage, and confidence levels.
                        </p>

                        {/* Live Transcript Mirror in Analysis Card */}
                        {(transcript || isListening) && (
                            <div className="bg-black/30 rounded-xl p-3 border border-white/5">
                                <div className="text-[9px] font-bold text-slate-400 uppercase mb-1">Live Audio Input</div>
                                <p className="text-xs text-emerald-300 font-mono italic leading-relaxed line-clamp-3">
                                    "{transcript || "Listening..."}"
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InterviewRoom;
