import { franc } from 'franc-min';

export const INTERVIEW_QUESTIONS = {
    CSE: {
        Technical: [
            { id: 1, question: "Explain the pillars of Object-Oriented Programming with real-world examples.", level: "Intermediate", keywords: ["encapsulation", "inheritance", "polymorphism", "abstraction", "class", "object"] },
            { id: 2, question: "What is the difference between a process and a thread? How do they communicate?", level: "Intermediate", keywords: ["memory", "shared", "execution", "lightweight", "context switch", "ipc", "inter-process"] },
            { id: 3, question: "Explain the CAP theorem and its significance in distributed systems.", level: "Advanced", keywords: ["consistency", "availability", "partition tolerance", "distributed", "trade-off", "node"] },
            { id: 4, question: "Describe how a RESTful API works and what are some best practices for designing one.", level: "Intermediate", keywords: ["http", "resource", "stateless", "get", "post", "put", "delete", "endpoint", "json"] },
        ],
        HR: [
            { id: 101, question: "Tell me about a time you faced a significant technical challenge and how you overcame it.", level: "Beginner", keywords: ["challenge", "solution", "learned", "team", "result", "situation", "task", "action"] },
            { id: 102, question: "Where do you see yourself in five years within the tech industry?", level: "Beginner", keywords: ["goal", "growth", "learning", "role", "leadership", "expert", "contribute"] },
        ]
    },
    'AI&DS': {
        Technical: [
            { id: 201, question: "Explain the difference between supervised and unsupervised learning.", level: "Beginner", keywords: ["labeled", "unlabeled", "training", "clustering", "classification", "regression", "data"] },
            { id: 202, question: "What is the vanishing gradient problem in deep learning, and how do we solve it?", level: "Advanced", keywords: ["activation", "function", "relu", "lstm", "residual", "backpropagation", "weight", "update"] },
            { id: 203, question: "Describe the trade-off between bias and variance in machine learning.", level: "Intermediate", keywords: ["overfitting", "underfitting", "complexity", "error", "model", "training", "test"] },
        ]
    }
};

export class InterviewManager {
    constructor(profile) {
        this.profile = profile;
        this.currentStep = 0;
        this.scores = [];
        this.isFinished = false;
        this.feedback = {
            strengths: [],
            improvements: []
        };
    }

    getGreeting() {
        return `Hello! Welcome to your ${this.profile.type} interview for ${this.profile.branch}. I am your AI interviewer today. Please sit comfortably, maintain eye contact with the camera, and let's begin.`;
    }

    getNextQuestion() {
        const branchQuestions = INTERVIEW_QUESTIONS[this.profile.branch] || INTERVIEW_QUESTIONS.CSE;
        const pool = branchQuestions[this.profile.type] || branchQuestions.Technical;

        if (this.currentStep < pool.length) {
            const q = pool[this.currentStep];
            this.lastQuestion = q;
            this.currentStep++;
            return q;
        }
        this.isFinished = true;
        return null;
    }

    getClarificationResponse(query) {
        const q = query.toLowerCase();

        // System/Meta-Checks
        if (q.includes("audible") || q.includes("hear me") || q.includes("audio")) {
            return "Yes, I can hear you clearly. Please continue with your response.";
        }
        if (q.includes("visible") || q.includes("see me") || q.includes("video")) {
            return "Yes, your video feed is stable. I can see you perfectly.";
        }
        if (q.includes("repeat") || q.includes("again") || q.includes("didn't get")) {
            return "Certainly. To repeat the question: " + (this.lastQuestion ? this.lastQuestion.question : "I was asking for your introduction.");
        }
        if (q.includes("example") || q.includes("hint") || q.includes("clue")) {
            return "Sure. Consider how this concept might relate to a real-world application or a project you've mentioned in your profile.";
        }
        if (q.includes("nervous") || q.includes("scared")) {
            return "It's completely natural to be a bit nervous. Just take a deep breath and speak your mind. I'm here to listen.";
        }
        if (q.includes("time") || q.includes("minute") || q.includes("wait")) {
            return "Of course. Take your time to frame your answer. I'm not in a hurry.";
        }
        if (q.includes("don't know") || q.includes("not sure") || q.includes("no idea")) {
            return "That's okay. You can try to explain any related concepts you're familiar with, or your general approach to this problem.";
        }

        return "I understand. Could you please elaborate a bit more, or do you need a specific clarification on the question?";
    }

    evaluateResponse(response, duration) {
        const q = this.lastQuestion;
        const responseLower = response.toLowerCase();
        const words = response.split(' ').filter(w => w.length > 0);
        const wordCount = words.length;

        // 0. Language Detection (Relaxed)
        // Franc expects 3 letter codes. 'eng' is English.
        let isEnglish = true;
        let languagePenalty = 0;

        if (wordCount > 5) {
            const detectedLang = franc(response);
            // If safely detected as NOT English and NOT Undetermined
            if (detectedLang !== 'eng' && detectedLang !== 'und') {
                // Check for minimal English keywords to be lenient
                const commonEnglishWords = ['the', 'is', 'and', 'to', 'of', 'in', 'it', 'that', 'you', 'i', 'a', 'my'];
                const hasEnglishStopWords = commonEnglishWords.some(w => responseLower.includes(w));

                // If no common English words found at all, assume non-English
                if (!hasEnglishStopWords) {
                    isEnglish = false;
                }
            }
        }

        // Instead of zeroing out, we apply a penalty if primarily non-English but maybe some English detected (or false positive)
        // If strictly NO English words found (isEnglish = false), we still allow technical scoring if keywords match, but penalize fluency heavily.
        if (!isEnglish) {
            languagePenalty = 5; // Heavy penalty on fluency/communication
            if (!this.feedback.improvements.includes("answer in English")) {
                this.feedback.improvements.push("Please try to answer in English.");
            }
        }

        // 1. Technical Accuracy (Keyword Match)
        let matchedKeywords = 0;
        if (q.keywords) {
            q.keywords.forEach(kw => {
                if (responseLower.includes(kw.toLowerCase())) matchedKeywords++;
            });
        }

        // Score: % of keywords matched (capped at 10)
        let contentScore = 0;
        if (q.keywords && q.keywords.length > 0) {
            contentScore = Math.min(10, Math.ceil((matchedKeywords / q.keywords.length) * 10));
            // Penalty for very short answers even if keywords match (e.g. simply listing them)
            if (wordCount < 6) {
                contentScore = Math.min(contentScore, 2);
            } else if (wordCount > 30 && contentScore < 5) {
                contentScore += 2;
            }
        } else {
            // Fallback if no keywords defined
            contentScore = Math.min(10, Math.floor(wordCount / 10));
        }

        // 2. Confidence (Duration + Smoothness heuristic)
        // Optimal: 15s - 2min for technical answers. 
        let confidenceScore = 8;
        if (duration < 5000) confidenceScore = 3; // Very short (<5s)
        else if (duration < 15000) confidenceScore = 5; // Short (<15s)
        else if (duration > 180000) confidenceScore -= 2; // Too long (>3min)

        // 3. Fluency (Filler words + Length check)
        const fillerCount = (responseLower.match(/\bum\b|\buh\b|\blike\b/g) || []).length;
        let fluencyScore = 10 - Math.min(5, fillerCount);

        // Penalize fluency for very short answers (lack of elaboration)
        if (wordCount < 10) fluencyScore = Math.min(fluencyScore, 4);

        // Apply Language Penalty
        fluencyScore = Math.max(1, fluencyScore - languagePenalty);

        // 4. Vocabulary (Complexity check)
        // Count unique words > 6 chars
        let vocabularyScore = 5; // Default average
        if (wordCount > 0) {
            const uniqueWords = new Set(words.map(w => w.toLowerCase().replace(/[^a-z0-9]/g, '')));
            const complexWords = [...uniqueWords].filter(w => w.length > 5).length;
            vocabularyScore = Math.min(10, Math.floor((complexWords / wordCount) * 20));

            if (wordCount < 10) vocabularyScore = Math.min(vocabularyScore, 3);
            if (wordCount > 20 && vocabularyScore < 4) vocabularyScore = 5;
        } else {
            vocabularyScore = 1;
            fluencyScore = 1;
            contentScore = 1;
            confidenceScore = 1;
        }

        // Apply Language Penalty to Vocab too
        vocabularyScore = Math.max(1, vocabularyScore - (languagePenalty / 2));


        let score = {
            questionId: q.id,
            content: contentScore,
            confidence: Math.max(1, confidenceScore),
            fluency: Math.max(1, fluencyScore),
            vocabulary: Math.max(1, vocabularyScore),
            matchedKeywords: matchedKeywords
        };

        // Generate specific feedback
        if (contentScore > 7) {
            this.feedback.strengths.push(`Good explanation of ${q.question.substring(0, 30)}...`);
        } else {
            this.feedback.improvements.push(`Review concepts related to: ${q.keywords ? q.keywords.slice(0, 3).join(', ') : 'this topic'}`);
        }

        if (fluencyScore < 7) {
            if (wordCount < 10) {
                if (!this.feedback.improvements.includes("elaborate more")) {
                    this.feedback.improvements.push("Try to elaborate more on your answers.");
                }
            } else if (!this.feedback.improvements.includes("work on reducing filler words")) {
                this.feedback.improvements.push("Practice speaking more clearly and reduce filler words (um, uh).");
            }
        }

        if (vocabularyScore < 5 && wordCount > 20) {
            if (!this.feedback.improvements.includes("enhance vocabulary")) {
                this.feedback.improvements.push("Try to use more professional and technical vocabulary.");
            }
        }

        this.scores.push(score);
        return score;
    }

    generateReport() {
        const avg = (key) => {
            if (this.scores.length === 0) return 0;
            return (this.scores.reduce((acc, s) => acc + s[key], 0) / this.scores.length).toFixed(1);
        };

        // ParseFloat handles strings, but we need to ensure numbers for NaN safety checks
        let technicalScore = parseFloat(avg('content')) || 0;
        let fluencyScore = parseFloat(avg('fluency')) || 0;
        let vocabularyScore = parseFloat(avg('vocabulary')) || 0;
        let confidenceScore = parseFloat(avg('confidence')) || 0;

        // Communication is now average of Fluency and Vocabulary
        let communicationScore = parseFloat(((fluencyScore + vocabularyScore) / 2).toFixed(1));
        if (isNaN(communicationScore)) communicationScore = 0;

        let totalScore = Math.floor(((technicalScore + communicationScore + confidenceScore) / 3) * 10);
        if (isNaN(totalScore)) totalScore = 0;

        // Dedupe feedback
        const uniqueStrengths = [...new Set(this.feedback.strengths)];
        const uniqueImprovements = [...new Set(this.feedback.improvements)];

        // Fallback feedback if empty
        if (uniqueStrengths.length === 0) uniqueStrengths.push("Attempted all questions.");
        if (uniqueImprovements.length === 0) uniqueImprovements.push("Contribute more to technical discussions.");

        return {
            overall: totalScore,
            technical: technicalScore,
            communication: communicationScore,
            fluency: fluencyScore,
            vocabulary: vocabularyScore,
            confidence: confidenceScore,
            readiness: totalScore > 75 ? "Ready" : totalScore > 50 ? "Partially Ready" : "Not Ready",
            strengths: uniqueStrengths.slice(0, 3), // Top 3
            areasForImprovement: uniqueImprovements.slice(0, 3) // Top 3
        };
    }
}
