// Core AI Interview Logic for HireEngine AI

// Predefined Question Banks for Offline Use
export const QUESTION_BANKS = {
    HR: [
        { id: 'hr_1', question: "Tell me about yourself and your background.", keywords: ["name", "student", "degree", "engineering", "passionate", "experience", "project"] },
        { id: 'hr_2', question: "What are your greatest strengths and weaknesses?", keywords: ["strength", "weakness", "learning", "team", "hardworking", "skill", "improve"] },
        { id: 'hr_3', question: "Where do you see yourself in five years?", keywords: ["career", "growth", "senior", "lead", "expert", "company", "goal"] },
        { id: 'hr_4', question: "Why do you want to work for our company?", keywords: ["culture", "innovation", "reputation", "values", "projects", "growth", "align"] },
        { id: 'hr_5', question: "Describe a situation where you worked in a team.", keywords: ["team", "collaboration", "conflict", "role", "success", "communication", "project"] },
        { id: 'hr_6', question: "How do you handle conflict or disagreement with a colleague?", keywords: ["listen", "discuss", "resolution", "calm", "perspective", "agreement"] },
        { id: 'hr_7', question: "Tell me about a time you took initiative or led a project.", keywords: ["lead", "initiative", "responsibility", "organized", "motivated", "result"] },
        { id: 'hr_8', question: "How do you handle tight deadlines or pressure?", keywords: ["prioritize", "focus", "plan", "calm", "deadline", "manage"] },
        { id: 'hr_9', question: "What is your biggest professional achievement so far?", keywords: ["project", "award", "result", "impact", "proud", "learned"] },
        { id: 'hr_10', question: "Do you have any questions for us?", keywords: ["role", "culture", "technology", "team", "opportunity"] },
        { id: 'hr_11', question: "What motivates you to perform your best at work?", keywords: ["motivation", "drive", "passion", "recognition", "learning", "challenge"] },
        { id: 'hr_12', question: "How do you handle feedback and criticism?", keywords: ["feedback", "criticism", "improve", "listen", "professional", "learned"] },
        { id: 'hr_13', question: "What do you know about HireEngine AI?", keywords: ["hireengine", "ai", "company", "services", "vision", "values"] },
        { id: 'hr_14', question: "Can you describe a time you failed and how you handled it?", keywords: ["failure", "learned", "resilience", "rectify", "mistake"] },
        { id: 'hr_15', question: "How do you stay organized and manage your time?", keywords: ["organized", "time management", "prioritize", "tools", "schedule"] },
        { id: 'hr_16', question: "What kind of work environment do you thrive in?", keywords: ["environment", "culture", "team", "collaborative", "flexible", "structured"] },
        { id: 'hr_17', question: "Tell me about a time you had to learn a new skill quickly.", keywords: ["learn", "skill", "fast", "adapt", "resourceful", "process"] },
        { id: 'hr_18', question: "How do you balance quality and speed in your work?", keywords: ["quality", "speed", "balance", "efficient", "thorough", "deadlines"] },
        { id: 'hr_19', question: "What are your hobbies outside of work/academics?", keywords: ["hobbies", "personal", "life", "balance", "passion", "creative"] },
        { id: 'hr_20', question: "If you could change one thing about your professional journey so far, what would it be?", keywords: ["change", "journey", "reflect", "growth", "decision", "learning"] },
        { id: 'hr_21', question: "How do you stay updated with industry trends?", keywords: ["trends", "learning", "news", "articles", "webinars", "curiosity"] },
        { id: 'hr_22', question: "Describe your ideal manager.", keywords: ["manager", "leader", "supportive", "feedback", "trust", "communication"] },
        { id: 'hr_23', question: "What do you do if you are given multiple tasks with the same deadline?", keywords: ["prioritize", "communicate", "deadline", "tasks", "management"] },
        { id: 'hr_24', question: "How do you handle a situation where a teammate is not contributing?", keywords: ["teammate", "contribution", "talk", "support", "resolution", "accountability"] },
        { id: 'hr_25', question: "What are the three words your friends would use to describe you?", keywords: ["friends", "describe", "personality", "traits", "honest", "reliable"] },
        { id: 'hr_26', question: "How do you handle work-life balance?", keywords: ["balance", "boundaries", "priority", "health", "efficient", "recharge"] },
        { id: 'hr_27', question: "What is your preferred communication style?", keywords: ["direct", "email", "verbal", "clear", "listen", "feedback"] },
        { id: 'hr_28', question: "Describe a time you had to deal with a difficult customer or client.", keywords: ["customer", "empathy", "patience", "solution", "calm", "listen"] },
        { id: 'hr_29', question: "How do you define success in your career?", keywords: ["growth", "impact", "learning", "contribution", "goals", "value"] },
        { id: 'hr_30', question: "What makes you a better candidate than others for this role?", keywords: ["unique", "skills", "passion", "fit", "experience", "dedication"] },
        { id: 'hr_31', question: "How do you stay motivated during repetitive tasks?", keywords: ["focus", "goal", "batching", "purpose", "discipline", "quality"] },
        { id: 'hr_32', question: "What is your approach to problem-solving?", keywords: ["analyze", "plan", "creative", "step-by-step", "collaboration", "logic"] },
        { id: 'hr_33', question: "Have you ever disagreed with a manager? How did you handle it?", keywords: ["disagree", "professional", "data", "discussion", "respect", "result"] },
        { id: 'hr_34', question: "What do you look for in a company culture?", keywords: ["values", "growth", "integrity", "collaboration", "inclusion", "mission"] },
        { id: 'hr_35', question: "How do you handle ambiguity in projects?", keywords: ["clarify", "flexible", "research", "adapt", "proactive", "questions"] },
        { id: 'hr_36', question: "What is the most important thing you learned in college/your last job?", keywords: ["lesson", "skill", "mindset", "learned", "growth", "experience"] },
        { id: 'hr_37', question: "How do you handle a situation where you made a mistake that affected the team?", keywords: ["ownership", "fix", "learn", "apology", "transparent", "solution"] },
        { id: 'hr_38', question: "What is your opinion on remote work vs office work?", keywords: ["remote", "office", "productivity", "collaboration", "balance", "flexibility"] },
        { id: 'hr_39', question: "How do you build trust with new team members?", keywords: ["reliability", "honesty", "communication", "support", "listening", "time"] },
        { id: 'hr_40', question: "Where do you get your professional inspiration from?", keywords: ["mentor", "industry", "books", "leaders", "innovation", "science"] },
        { id: 'hr_41', question: "What is your strategy for learning a complex new technology?", keywords: ["practice", "documentation", "structure", "build", "community", "curiosity"] },
        { id: 'hr_42', question: "How do you handle a high-stress environment?", keywords: ["breath", "prioritize", "break", "focus", "calm", "support"] },
        { id: 'hr_43', question: "What role does ethics play in your professional life?", keywords: ["integrity", "ethics", "honesty", "values", "right", "transparent"] },
        { id: 'hr_44', question: "How do you give constructive feedback to a peer?", keywords: ["private", "specific", "actionable", "kind", "growth", "direct"] },
        { id: 'hr_45', question: "What is your favorite team project you ever worked on?", keywords: ["project", "team", "success", "learned", "role", "collaboration"] },
        { id: 'hr_46', question: "How do you handle a project that is going over budget or behind schedule?", keywords: ["communicate", "pivot", "prioritize", "efficiency", "report", "solution"] },
        { id: 'hr_47', question: "What is the importance of diversity in the workplace?", keywords: ["inclusion", "perspective", "ideas", "creativity", "culture", "growth"] },
        { id: 'hr_48', question: "How do you keep yourself from burning out?", keywords: ["hobbies", "breaks", "balance", "mental health", "boundaries", "sleep"] },
        { id: 'hr_49', question: "Describe your communication style in 3 words.", keywords: ["transparent", "direct", "collaborative", "clear", "active", "honest"] },
        { id: 'hr_50', question: "What is one thing you want to be remembered for at your next company?", keywords: ["impact", "legacy", "helpfulness", "innovation", "reliability", "growth"] },
        { id: 'hr_51', question: "How do you approach critical thinking?", keywords: ["logic", "evidence", "bias", "analysis", "questions", "objective"] },
        { id: 'hr_52', question: "What is the difference between a boss and a leader?", keywords: ["vision", "support", "inspire", "orders", "mentorship", "empathy"] },
        { id: 'hr_53', question: "Tell me about a time you had to persuade someone to see your point of view.", keywords: ["persuade", "data", "logic", "empathy", "listen", "result"] },
        { id: 'hr_54', question: "How do you handle competitive environments?", keywords: ["drive", "growth", "healthy", "focus", "collaboration", "performance"] },
        { id: 'hr_55', question: "What is your biggest regret so far, and how did you overcome it?", keywords: ["regret", "learn", "growth", "move on", "perspective", "decision"] },
        { id: 'hr_56', question: "How do you handle micro-management?", keywords: ["trust", "results", "communication", "updates", "transparency", "autonomy"] },
        { id: 'hr_57', question: "What is your favorite professional tool or software?", keywords: ["efficiency", "workflow", "tool", "productivity", "organized", "collaboration"] },
        { id: 'hr_58', question: "How do you ensure you are meeting the expectations of your role?", keywords: ["feedback", "metrics", "goals", "updates", "check-in", "clarity"] },
        { id: 'hr_59', question: "What is the most creative solution you've ever come up with?", keywords: ["creative", "solution", "think outside the box", "problem", "impact", "learned"] },
        { id: 'hr_60', question: "Describe a time you had to adapt to a major change at work/college.", keywords: ["adapt", "change", "pivot", "learning", "flexibility", "calm"] },
        { id: 'hr_61', question: "How do you handle people with very different personalities from yours?", keywords: ["empathy", "respect", "listen", "style", "collaboration", "perspective"] },
        { id: 'hr_62', question: "What does professionalism mean to you?", keywords: ["respect", "integrity", "reliability", "boundary", "quality", "etiquette"] },
        { id: 'hr_63', question: "Tell me about a time you went above and beyond for a project.", keywords: ["effort", "extra", "dedication", "quality", "result", "impact"] },
        { id: 'hr_64', question: "How do you stay focused when working remotely?", keywords: ["environment", "schedule", "focus", "discipline", "breaks", "tasks"] },
        { id: 'hr_65', question: "What is your approach to networking?", keywords: ["relationship", "value", "learn", "community", "connect", "mentor"] },
        { id: 'hr_66', question: "How do you handle requests that you cannot complete due to time?", keywords: ["honesty", "prioritize", "no", "delegate", "alternate", "transparent"] },
        { id: 'hr_67', question: "What is your preferred way to receive praise?", keywords: ["recognition", "private", "public", "feedback", "motivate", "growth"] },
        { id: 'hr_68', question: "Describe a situation where you had to lead without formal authority.", keywords: ["lead", "influence", "trust", "initiative", "persuade", "team"] },
        { id: 'hr_69', question: "What are the common misconceptions about your field?", keywords: ["myth", "reality", "education", "skill", "industry", "clarify"] },
        { id: 'hr_70', question: "How do you handle a project that you find boring or uninteresting?", keywords: ["discipline", "purpose", "efficiency", "gameify", "quality", "professionalism"] },
        { id: 'hr_71', question: "What is the best piece of advice you've ever received?", keywords: ["advice", "mentor", "growth", "life", "career", "impact"] },
        { id: 'hr_72', question: "How do you prepare for a high-stakes presentation?", keywords: ["practice", "research", "structure", "visuals", "calm", "audience"] },
        { id: 'hr_73', question: "What is your relationship with social media in a professional context?", keywords: ["branding", "learning", "boundary", "networking", "reputation", "professional"] },
        { id: 'hr_74', question: "How do you handle a teammate who is being negative?", keywords: ["empathy", "positive", "focus", "listen", "boundary", "redirect"] },
        { id: 'hr_75', question: "What is your plan for the first 90 days in this role?", keywords: ["learn", "contribute", "goals", "relationships", "impact", "culture"] }
    ],
    Coding: [
        { id: 'code_1', question: "Explain the concept of Object-Oriented Programming (OOP) and its main pillars.", keywords: ["object", "class", "inheritance", "polymorphism", "encapsulation", "abstraction"] },
        { id: 'code_2', question: "What is the difference between a Process and a Thread?", keywords: ["memory", "shared", "execution", "lightweight", "context", "multithreading"] },
        { id: 'code_3', question: "Explain Time Complexity and Space Complexity with an example.", keywords: ["big o", "notation", "memory", "execution", "time", "algorithm", "input"] },
        { id: 'code_4', question: "What are Data Structures? Explain the difference between Stack and Queue.", keywords: ["lifo", "fifo", "push", "pop", "enqueue", "dequeue", "linear"] },
        { id: 'code_5', question: "What is a Database Index and why is it useful?", keywords: ["search", "speed", "query", "performance", "column", "table", "lookup"] },
        { id: 'code_6', question: "What is the difference between SQL and NoSQL databases?", keywords: ["relational", "schema", "scaling", "document", "table", "structure"] },
        { id: 'code_7', question: "What is a REST API and how does it work?", keywords: ["http", "request", "response", "get", "post", "json", "endpoint"] },
        { id: 'code_8', question: "Explain the basic Git commands and workflow.", keywords: ["commit", "push", "pull", "branch", "merge", "repository", "clone"] },
        { id: 'code_9', question: "Why is Unit Testing important in software development?", keywords: ["bug", "quality", "test", "verification", "code", "reliable"] },
        { id: 'code_10', question: "What is Cloud Computing and what are its benefits?", keywords: ["server", "aws", "azure", "scale", "cost", "internet", "hosting"] },
        { id: 'code_11', question: "Explain the concept of 'Hoisting' in JavaScript.", keywords: ["hoisting", "variables", "functions", "scope", "declarations", "let", "const"] },
        { id: 'code_12', question: "What is the difference between synchronous and asynchronous programming?", keywords: ["sync", "async", "blocking", "event loop", "callback", "promise", "await"] },
        { id: 'code_13', question: "What is a 'Closure' in programming?", keywords: ["closure", "scope", "function", "lexical", "variable", "environment"] },
        { id: 'code_14', question: "How does a 'Middleware' work in framework like Express?", keywords: ["middleware", "request", "response", "next", "pipeline", "execution"] },
        { id: 'code_15', question: "Explain the difference between GET and POST requests.", keywords: ["get", "post", "params", "body", "idempotent", "security", "data"] },
        { id: 'code_16', question: "What is Normalization in Database systems?", keywords: ["normalization", "redundancy", "1nf", "2nf", "3nf", "structure", "table"] },
        { id: 'code_17', question: "What is the purpose of 'Docker' and containers?", keywords: ["docker", "container", "isolation", "environment", "deployment", "image"] },
        { id: 'code_18', question: "What is an Interface in OOP?", keywords: ["interface", "contract", "method", "class", "implementation", "abstraction"] },
        { id: 'code_19', question: "Explain the concept of 'Garbage Collection'.", keywords: ["garbage", "collection", "memory", "management", "auto", "heap", "delete"] },
        { id: 'code_20', question: "What is the difference between Inner Join and Left Join in SQL?", keywords: ["join", "inner", "left", "null", "rows", "matching", "table"] },
        { id: 'code_21', question: "What are 'Promises' in JavaScript?", keywords: ["promise", "resolve", "reject", "then", "catch", "async", "state"] },
        { id: 'code_22', question: "What is the virtual DOM in React?", keywords: ["virtual dom", "react", "reconciliation", "performance", "ui", "diffing"] },
        { id: 'code_23', question: "Explain the 'Single Responsibility Principle' in SOLID.", keywords: ["solid", "srp", "single", "responsibility", "class", "purpose", "clean"] },
        { id: 'code_24', question: "What is a Binary Search Tree (BST)?", keywords: ["bst", "binary", "search", "tree", "node", "left", "right", "root"] },
        { id: 'code_25', question: "What is the purpose of 'useEffect' hook in React?", keywords: ["useeffect", "hook", "side effect", "lifecycle", "dependency", "render"] }
    ]
};

export class InterviewManager {
    constructor(profile) {
        this.profile = profile;
        // Robust type selection: Handle "Technical", "Coding", or fallback to "HR"
        const typeKey = (profile.type === 'Technical' || profile.type === 'Coding') ? 'Coding' : 'HR';

        // Randomize/Shuffle questions from the bank
        const bank = [...QUESTION_BANKS[typeKey]];
        this.questions = bank.sort(() => Math.random() - 0.5);

        console.log(`[Manager] Randomized ${this.questions.length} questions for ${profile.name}.`);

        this.currentStep = 0;
        this.scores = [];
        this.qaLog = [];
        this.isFinished = false;
        this.lastResponseKeywords = [];
        this.feedback = {
            strengths: [],
            improvements: []
        };
    }

    getGreeting() {
        return `Hello ${this.profile.name}. Welcome to the HireEngine AI ${this.profile.type} mock assessment. I will be your AI assessor. We have 5 minutes for this session. Please answer concisely and clearly.`;
    }

    getNextQuestion() {
        if (this.currentStep < 5) { // Force a 5-question limit for better 5-min timing balance
            let q;

            // "AI Dynamic Logic": Check last keywords to pick a follow-up
            if (this.lastResponseKeywords.length > 0) {
                const k = this.lastResponseKeywords[0];
                const followUp = this.questions.find((quest, idx) =>
                    idx >= this.currentStep &&
                    quest.keywords.some(kw => kw.includes(k) || k.includes(kw))
                );
                if (followUp) {
                    q = followUp;
                    // Move followUp to current index to keep internal tracking clean
                    const fIdx = this.questions.indexOf(followUp);
                    this.questions.splice(fIdx, 1);
                    this.questions.splice(this.currentStep, 0, followUp);
                }
            }

            if (!q) q = this.questions[this.currentStep];

            this.lastQuestion = q;
            this.currentStep++;
            return q;
        }
        this.isFinished = true;
        return null;
    }

    getClarificationResponse(query) {
        const q = query.toLowerCase();

        // Robust Audible Checks
        if (q.includes("audible") || q.includes("hear me") || q.includes("can you hear") || q.includes("voice"))
            return "Yes, you are audible.";

        if (q.includes("repeat") || q.includes("pardon") || q.includes("say that again") || q.includes("question again"))
            return "The question is: " + this.lastQuestion.question;

        if (q.includes("wait") || q.includes("moment") || q.includes("time"))
            return "Take your time.";

        return null;
    }

    evaluateResponse(response, durationMs) {
        const q = this.lastQuestion;
        const responseLower = response.toLowerCase();
        const words = response.split(' ').filter(w => w.length > 0);
        const wordCount = words.length;

        // 1. Keyword Matching (40% weight)
        let matches = 0;
        this.lastResponseKeywords = [];
        q.keywords.forEach(k => {
            if (responseLower.includes(k.toLowerCase())) {
                matches++;
                this.lastResponseKeywords.push(k);
            }
        });
        // Full score if 50% of keywords mentioned
        const keywordRatio = Math.min(1, matches / (q.keywords.length * 0.5));
        const keywordScore = keywordRatio * 10;

        // 2. Duration/Length (30% weight)
        // Expected: > 20 words for good answer
        let lengthScore = 0;
        if (wordCount > 50) lengthScore = 10;
        else if (wordCount > 20) lengthScore = 7;
        else if (wordCount > 5) lengthScore = 4;
        else lengthScore = 1;

        // 3. Silence/Filler Penalty (Simulated via simple heuristics) (30% weight)
        // If duration is long but low word count -> silence
        // If "um", "uh" high count -> penalty
        let fluencyScore = 8; // Start high
        const fillerCount = (responseLower.match(/\bum\b|\buh\b/g) || []).length;
        fluencyScore -= fillerCount * 0.5;
        if (durationMs > 10000 && wordCount < 5) fluencyScore = 2; // Mostly silence

        fluencyScore = Math.max(1, Math.min(10, fluencyScore));

        // Aggregate for this question
        const totalQScore = (keywordScore * 0.4) + (lengthScore * 0.3) + (fluencyScore * 0.3);

        const finalizedScore = {
            content: keywordScore,
            fluency: fluencyScore,
            confidence: lengthScore, // Proxy for confidence
            total: totalQScore
        };

        // Check if we are re-evaluating the current question
        if (this.scores.length === this.currentStep) {
            // Overwrite the last score and log if this is a retry
            this.scores[this.scores.length - 1] = finalizedScore;
            this.qaLog[this.qaLog.length - 1] = {
                question: q.question,
                answer: response,
                score: totalQScore.toFixed(1)
            };
        } else {
            // Normal first-time evaluation
            this.scores.push(finalizedScore);
            this.qaLog.push({
                question: q.question,
                answer: response,
                score: totalQScore.toFixed(1)
            });
        }

        // Generate Feedback
        if (totalQScore > 7) {
            if (this.feedback.strengths.length < 3) this.feedback.strengths.push(`Good grasp of ${q.keywords[0] || 'topic'}.`);
        } else {
            if (this.feedback.improvements.length < 3) this.feedback.improvements.push(`Improve knowledge on: ${q.keywords.slice(0, 2).join(', ')}.`);
        }

        return finalizedScore;
    }

    skipQuestion() {
        const q = this.lastQuestion;
        if (!q) return;

        console.log("Skipping question:", q.question);

        const skippedScore = {
            content: 0,
            fluency: 0,
            confidence: 0,
            total: 0
        };
        this.scores.push(skippedScore);

        this.qaLog.push({
            question: q.question,
            answer: " [SKIPPED] ",
            score: "0.0"
        });
    }

    generateReport() {
        const avg = (key) => {
            if (this.scores.length === 0) return 0;
            return this.scores.reduce((acc, s) => acc + s[key], 0) / this.scores.length;
        };

        const overall = Math.round(avg('total') * 10) / 10;
        const technical = Math.round(avg('content') * 10) / 10;
        const fluency = Math.round(avg('fluency') * 10) / 10;
        const confidence = Math.round(avg('confidence') * 10) / 10;

        const technicalAdvise = [];
        const communicationAdvise = [];
        const behavioralAdvise = [];

        // Technical Advise
        if (technical < 8) {
            technicalAdvise.push("Deepen your understanding of core concepts like " + (this.questions[0]?.keywords.slice(0, 2).join(', ') || "programming fundamentals") + ".");
            technicalAdvise.push("Try to use more industry-standard terminology in your explanations.");
        } else {
            technicalAdvise.push("Strong technical foundation. Keep exploring advanced architectural patterns.");
        }

        // Communication Advise
        if (fluency < 7) {
            communicationAdvise.push("Practice speaking in a continuous flow. Try to minimize pauses between thoughts.");
            communicationAdvise.push("Record your own voice and listen for 'filler words' like 'actually' or 'basically'.");
        } else {
            communicationAdvise.push("Excellent clarity and pace. You communicate complex ideas effectively.");
        }

        // Behavioral/Mock Advise
        if (confidence < 7) {
            behavioralAdvise.push("Confidence comes with practice. Try more mock sessions to get comfortable with the AI format.");
            behavioralAdvise.push("Structure your answers using the STAR method (Situation, Task, Action, Result) for better impact.");
        } else {
            behavioralAdvise.push("Professional and confident demeanor. This will serve you well in real-world interviews.");
        }

        // General suggestions for backward compatibility or simple lists
        const suggestions = [...technicalAdvise, ...communicationAdvise].slice(0, 3);
        if (this.qaLog.some(l => l.answer === " [SKIPPED] ")) suggestions.push("Always attempt to answer; it shows problem-solving resilience.");

        return {
            overall,
            technical,
            fluency,
            confidence,
            communication: fluency,
            strengths: this.feedback.strengths.length ? this.feedback.strengths : ["Good attempt at answering questions."],
            areasForImprovement: this.feedback.improvements.length ? this.feedback.improvements : ["Elaborate more on technical details."],
            suggestions: suggestions,
            detailedFeedback: {
                technical: technicalAdvise,
                communication: communicationAdvise,
                behavioral: behavioralAdvise
            },
            qa_log: this.qaLog
        };
    }
}
