import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Video, VideoOff, Play, Square, Clock, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { InterviewManager } from '../logic/InterviewEngine';
import { GazeTracker } from '../logic/GazeTracker';
import GazeWarning from './GazeWarning';

const InterviewRoom = ({ profile, onFinish }) => {
    if (!profile) {
        return (
            <div className="h-screen w-full flex items-center justify-center bg-[#020610] text-white">
                <div className="text-center">
                    <p className="text-xl font-bold mb-4">Interview Profile Missing</p>
                    <button onClick={() => window.location.reload()} className="bg-blue-600 px-6 py-2 rounded-lg">Return to Home</button>
                </div>
            </div>
        );
    }
    const [manager] = useState(new InterviewManager(profile));
    const [currentQuestion, setCurrentQuestion] = useState(null);
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [timeLeft, setTimeLeft] = useState(300); // 5 Minutes Total
    const [isThinking, setIsThinking] = useState(false); // AI State
    const [cameraActive, setCameraActive] = useState(false);
    const [showCameraPopup, setShowCameraPopup] = useState(false);
    const [tabWarning, setTabWarning] = useState(false);
    const [gazeWarning, setGazeWarning] = useState(null);
    const [debugData, setDebugData] = useState(null);
    const [isInitializing, setIsInitializing] = useState(true);
    const [initStatus, setInitStatus] = useState("Initializing camera...");
    const [retryCount, setRetryCount] = useState(0);
    const [accumulatedTranscript, setAccumulatedTranscript] = useState('');
    const [isWaitingPrompt, setIsWaitingPrompt] = useState(false);

    // Refs
    const videoRef = useRef(null);
    const recognitionRef = useRef(null);
    const timerRef = useRef(null);
    const startTimeRef = useRef(null);
    const isMountedRef = useRef(true);
    const isListeningRef = useRef(false);
    const recognitionInstanceRef = useRef(null);
    const silenceTimerRef = useRef(null);
    const gazeTrackerRef = useRef(null);
    const utteranceRef = useRef(null); // Fix for SpeechSynthesis GC bug
    const [speechSupported, setSpeechSupported] = useState(true);
    const [micStatus, setMicStatus] = useState('READY'); // READY, LISTENING, ERROR, SPEAKING

    // Sync ref
    useEffect(() => {
        isListeningRef.current = isListening;
    }, [isListening]);

    // 1. Initialization Effect
    useEffect(() => {
        isMountedRef.current = true;

        const handleMalpractice = (reason) => {
            if (isMountedRef.current) {
                console.warn(`[Malpractice] ${reason}. Terminating...`);
                endInterview(reason);
            }
        };

        // Instantaneous detection
        const handleBlur = () => handleMalpractice("Malpractice Detected: Tab/Window Switch");
        const handleVisibility = () => {
            if (document.hidden) handleMalpractice("Malpractice Detected: Tab Switching");
        };

        window.addEventListener('blur', handleBlur);
        document.addEventListener('visibilitychange', handleVisibility);

        // Camera Setup
        const setupCamera = async () => {
            console.log("Requesting camera and microphone access...");
            setInitStatus("Accessing camera & microphone...");

            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                console.error("MediaDevices API not supported in this browser.");
                setShowCameraPopup(true);
                setIsInitializing(false);
                return;
            }

            try {
                const constraints = {
                    video: {
                        width: { ideal: 1280 },
                        height: { ideal: 720 },
                        facingMode: "user"
                    },
                    audio: true
                };

                const stream = await navigator.mediaDevices.getUserMedia(constraints);
                console.log("Camera access granted.");
                setInitStatus("Loading AI Models...");

                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    // Force play
                    await videoRef.current.play().catch(e => console.error("Video play failed:", e));

                    // Initialize Gaze Tracker
                    gazeTrackerRef.current = new GazeTracker(videoRef.current, (warning, data) => {
                        setGazeWarning(warning);
                        setDebugData(data);
                    });

                    // Give models a moment to spin up
                    setTimeout(() => {
                        if (isMountedRef.current) {
                            setIsInitializing(false);
                            setCameraActive(true);
                            setShowCameraPopup(false);

                            // Start Interview once camera is ready
                            speak(manager.getGreeting(), () => {
                                handleNextQuestion();
                                startTimer();
                            });
                        }
                    }, 1500);
                }
            } catch (err) {
                console.error("Media Access Error:", err.name, err.message);
                setCameraActive(false);
                setShowCameraPopup(true);
                setIsInitializing(false);

                // Specific feedback for Admin/User
                if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
                    alert("Camera/Mic access denied. Please enable permissions in your browser settings (click the lock icon in the URL bar).");
                } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
                    alert("No camera or microphone detected. Please plug in a device to proceed.");
                }
            }
        };

        setupCamera();

        return () => {
            isMountedRef.current = false;
            window.removeEventListener('blur', handleBlur);
            document.removeEventListener('visibilitychange', handleVisibility);
            window.speechSynthesis.cancel();
            if (timerRef.current) clearInterval(timerRef.current);
            if (recognitionRef.current) recognitionRef.current.stop();
            if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
            if (gazeTrackerRef.current) gazeTrackerRef.current.stop();
        };
    }, []);

    // 2. Continuous Recognition Management
    const initRecognition = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            console.error("Speech Recognition not supported in this browser.");
            return null;
        }

        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            console.log("[Mic] Recognition started");
        };

        recognition.onresult = (event) => {
            let finalTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                }
            }

            const currentText = Array.from(event.results)
                .map(result => result[0].transcript)
                .join(' ');

            if (isMountedRef.current) {
                console.log("[Mic] Transcript update:", currentText);
                setTranscript(currentText);
            }
        };

        recognition.onerror = (event) => {
            console.error("[Mic] Recognition error:", event.error);
            if (event.error === 'network') {
                console.error("Speech recognition network error.");
            }
            if (event.error === 'not-allowed') {
                setCameraActive(false);
                setShowCameraPopup(true);
            }
            if (event.error === 'no-speech') {
                console.warn("No speech detected.");
            }

            // If it's a transient error and we should be listening, restart
            if (isListeningRef.current && isMountedRef.current && event.error !== 'not-allowed') {
                setTimeout(() => {
                    try { recognition.start(); } catch (e) { }
                }, 1000);
            }
        };

        recognition.onend = () => {
            console.log("[Mic] Recognition ended");
            if (isListeningRef.current && isMountedRef.current) {
                console.log("Mic session ended unexpectedly, restarting...");
                try { recognition.start(); } catch (e) { }
            }
        };

        return recognition;
    };

    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            setSpeechSupported(false);
        }
        recognitionInstanceRef.current = initRecognition();
    }, []);

    const startTimer = () => {
        if (timerRef.current) return; // Don't restart if already running
        timerRef.current = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(timerRef.current);
                    endInterview("Time Limit Reached");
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
        utteranceRef.current = utterance; // RETAIN REFERENCE to prevent GC

        utterance.rate = 1.2;
        utterance.pitch = 1.0;

        utterance.onstart = () => {
            setMicStatus('SPEAKING');
            isListeningRef.current = false;
            setIsListening(false);
            if (recognitionInstanceRef.current) {
                try { recognitionInstanceRef.current.stop(); } catch (e) { }
            }
        };

        utterance.onend = () => {
            utteranceRef.current = null; // Clear reference
            setMicStatus('READY');
            if (isMountedRef.current && callback) callback();
        };

        utterance.onerror = (event) => {
            console.error("SpeechSynthesis Error:", event);
            utteranceRef.current = null;
            if (isMountedRef.current && callback) callback(); // Proceed even on error
        };

        window.speechSynthesis.speak(utterance);
    };

    const handleNextQuestion = () => {
        const q = manager.getNextQuestion();
        setRetryCount(0);
        setAccumulatedTranscript('');
        if (q) {
            setCurrentQuestion(q);
            setTranscript('');
            speak(q.question, () => {
                startListening();
            });
        } else {
            endInterview("All Questions Completed");
        }
    };

    const startListening = () => {
        console.log("[Mic] Intensive start initiated...");
        setTranscript('');
        setIsListening(true);
        isListeningRef.current = true;
        startTimeRef.current = Date.now();
        setMicStatus('LISTENING');

        if (recognitionInstanceRef.current) {
            const tryStart = (retries = 3) => {
                try {
                    recognitionInstanceRef.current.start();
                    console.log("[Mic] Successfully started.");
                } catch (e) {
                    if (e.message.includes("already started")) {
                        console.log("[Mic] Already running, okay.");
                    } else if (retries > 0) {
                        console.warn(`[Mic] Start attempt failed, retrying (${retries} left)...`, e.message);
                        setTimeout(() => tryStart(retries - 1), 300);
                    } else {
                        console.error("[Mic] Failed to start after retries.");
                        setMicStatus('ERROR');
                    }
                }
            };
            tryStart();
        } else {
            setMicStatus('ERROR');
        }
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

        // Standard Auto-Advance (6 seconds gap)
        if (transcript.split(' ').length > 2) {
            // Show "Waiting" prompt after 3 seconds of silence
            const waitingTimer = setTimeout(() => {
                setIsWaitingPrompt(true);
            }, 3000);

            silenceTimerRef.current = setTimeout(() => {
                console.log("Silence detected (6s). Auto-submitting...");
                handleSubmitClick();
            }, 6000);

            return () => {
                clearTimeout(waitingTimer);
                setIsWaitingPrompt(false);
                if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
            };
        }

        return () => {
            if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
        };
    }, [transcript, isListening]);

    const stopListeningAndSubmit = () => {
        if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);

        setIsListening(false);
        isListeningRef.current = false;
        setIsThinking(true);
        if (recognitionInstanceRef.current) {
            try { recognitionInstanceRef.current.stop(); } catch (e) { }
        }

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
        const fullTranscript = accumulatedTranscript
            ? `${accumulatedTranscript} ${transcript}`
            : transcript;

        const finalizedScore = manager.evaluateResponse(fullTranscript, duration);

        // Interactive Logic: Check if score is satisfactory (e.g., < 4.5) and retryCount < 1
        if (finalizedScore.total < 4.5 && retryCount < 1 && transcript.trim().length > 0) {
            setRetryCount(prev => prev + 1);
            setAccumulatedTranscript(fullTranscript);
            setTranscript('');
            setIsThinking(false);

            speak("Take your time. That answer was a bit brief. Could you please elaborate more on this topic?", () => {
                startListening();
            });
            return;
        }

        setTimeout(handleNextQuestion, 500); // Faster transition
    };

    const endInterview = (reason) => {
        window.speechSynthesis.cancel(); // Stop talking immediately
        if (recognitionRef.current) recognitionRef.current.stop();

        console.log(`Ending Interview. Reason: ${reason}`);

        // Save what we have
        const finalReport = manager.generateReport();

        // Inject Termination Reason and status
        if (reason && (reason.includes("Tab Switching") || reason.includes("Malpractice") || reason.includes("Time Limit"))) {
            // If malpractice, fail them hard
            if (reason.includes("Malpractice")) {
                finalReport.terminationReason = reason;
                finalReport.status = "Terminated";
                finalReport.overall = 0.0;
                finalReport.suggestions = ["Interview terminated due to malpractice."];
            }
        }

        onFinish(finalReport);
    };

    // Format time
    const mins = Math.floor(timeLeft / 60);
    const secs = (timeLeft % 60).toString().padStart(2, '0');

    return (
        <div className="h-screen w-full bg-[#020610] overflow-hidden flex flex-col p-6 font-sans">
            <GazeWarning warningType={gazeWarning} debugData={debugData} />

            {/* Initialization Overlay */}
            <AnimatePresence>
                {isInitializing && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[150] bg-[#020610] flex flex-col items-center justify-center p-6"
                    >
                        <div className="relative">
                            <div className="w-24 h-24 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-12 h-12 bg-blue-500/10 rounded-full animate-pulse" />
                            </div>
                        </div>
                        <h2 className="text-2xl font-bold text-white mt-8 mb-2">Preparing Your Interview</h2>
                        <p className="text-blue-400 font-mono text-sm tracking-widest uppercase animate-pulse">{initStatus}</p>

                        <div className="mt-12 flex flex-col items-center gap-4">
                            <button
                                onClick={() => {
                                    setIsInitializing(false);
                                    setCameraActive(true);
                                    setShowCameraPopup(false);
                                    speak(manager.getGreeting(), () => {
                                        handleNextQuestion();
                                        startTimer();
                                    });
                                }}
                                className="px-6 py-2 bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 border border-blue-500/30 rounded-lg text-xs font-bold uppercase tracking-widest transition-all"
                            >
                                Skip Initialization & Start
                            </button>
                            <p className="text-slate-500 text-[10px] max-w-xs text-center leading-relaxed">
                                AI models taking too long? You can skip and start the interview manually.
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Camera Enforcement Popup */}
            <AnimatePresence>
                {showCameraPopup && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-6 backdrop-blur-md"
                    >
                        <div className="bg-[#0A111F] p-10 rounded-[2rem] border border-blue-500/30 max-w-lg text-center shadow-2xl">
                            <VideoOff size={64} className="text-red-500 mx-auto mb-6" />
                            <h2 className="text-3xl font-black text-white mb-4">Camera Required</h2>
                            <p className="text-slate-400 mb-8 leading-relaxed">
                                To proceed with the interview, please enable your camera. This is required for a secure and monitored assessment environment.
                            </p>
                            <button
                                onClick={() => window.location.reload()}
                                className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-xl font-bold transition-all shadow-lg hover:scale-105"
                            >
                                Grant Access & Refresh
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Tab Switching Warning */}
            <AnimatePresence>
                {tabWarning && (
                    <motion.div
                        initial={{ y: -100, opacity: 0 }}
                        animate={{ y: 20, opacity: 1 }}
                        exit={{ y: -100, opacity: 0 }}
                        className="fixed top-0 left-1/2 -translate-x-1/2 z-[110] bg-amber-500 text-black px-8 py-4 rounded-2xl font-bold shadow-2xl flex items-center gap-3 border border-amber-400"
                    >
                        <AlertCircle size={24} />
                        <div>
                            <p className="text-sm">Warning: Tab switching detected!</p>
                            <p className="text-[10px] opacity-80 uppercase tracking-widest">This incident has been logged for review.</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Header */}
            <header className="flex justify-between items-center mb-6 px-4 py-4 rounded-3xl bg-[#0A111F] border border-white/5">
                <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${micStatus === 'LISTENING' ? 'bg-red-500 animate-pulse' : micStatus === 'SPEAKING' ? 'bg-blue-500 animate-bounce' : 'bg-slate-500'}`} />
                    <span className="text-xs font-bold tracking-widest text-slate-300 uppercase">
                        {micStatus === 'LISTENING' ? "Student Speaking (Mic Active)" : micStatus === 'SPEAKING' ? "AI Assessor Speaking" : "Standby"}
                    </span>
                    {!speechSupported && (
                        <div className="px-3 py-1 bg-red-500/10 border border-red-500/20 rounded-full text-red-500 text-[10px] font-bold uppercase tracking-widest">
                            Voice Input Unsupported
                        </div>
                    )}
                    {micStatus === 'ERROR' && (
                        <div className="px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-500 text-[10px] font-bold uppercase tracking-widest">
                            Mic Retrying...
                        </div>
                    )}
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
                            playsInline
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
                                        <AnimatePresence>
                                            {isWaitingPrompt && (
                                                <motion.div
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: 'auto' }}
                                                    exit={{ opacity: 0, height: 0 }}
                                                    className="mt-2 text-blue-400 text-xs font-bold uppercase tracking-[0.2em] border-t border-white/5 pt-2 flex items-center gap-2"
                                                >
                                                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
                                                    AI is waiting for your conclusion...
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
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
                                    ? "bg-blue-600 hover:bg-blue-500 text-white"
                                    : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                                    }`}
                            >
                                {isListening ? (isWaitingPrompt ? "Complete Answer" : "Submit Answer") : "Next Question"} <span className="text-xl">→</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Sidebar (4 cols) */}
                <div className="col-span-4 flex flex-col gap-4">

                    {/* Platform Card */}
                    <div className="bg-[#0A111F] rounded-[2rem] p-8 border border-white/5">
                        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Platform</div>
                        <h2 className="text-2xl font-black text-white">HireEngine AI Assessment</h2>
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
