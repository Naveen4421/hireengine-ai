import { franc } from 'franc-min';

// Predefined Question Banks for Offline Use
export const QUESTION_BANKS = {
    HR: [
        // 1. Core Profile
        { id: 'hr_1', question: "Tell me about yourself and your background.", keywords: ["name", "student", "degree", "engineering", "passionate", "experience", "project"] },

        // 2. Strengths/Weaknesses
        { id: 'hr_2', question: "What are your greatest strengths and weaknesses?", keywords: ["strength", "weakness", "learning", "team", "hardworking", "skill", "improve"] },

        // 3. Career Goals
        { id: 'hr_3', question: "Where do you see yourself in five years?", keywords: ["career", "growth", "senior", "lead", "expert", "company", "goal"] },

        // 4. Company Motivation
        { id: 'hr_4', question: "Why do you want to work for our company?", keywords: ["culture", "innovation", "reputation", "values", "projects", "growth", "align"] },

        // 5. Teamwork
        { id: 'hr_5', question: "Describe a situation where you worked in a team.", keywords: ["team", "collaboration", "conflict", "role", "success", "communication", "project"] },

        // 6. Conflict Resolution (New)
        { id: 'hr_6', question: "How do you handle conflict or disagreement with a colleague?", keywords: ["listen", "discuss", "resolution", "calm", "perspective", "agreement"] },

        // 7. Leadership (New)
        { id: 'hr_7', question: "Tell me about a time you took initiative or led a project.", keywords: ["lead", "initiative", "responsibility", "organized", "motivated", "result"] },

        // 8. Adaptability (New)
        { id: 'hr_8', question: "How do you handle tight deadlines or pressure?", keywords: ["prioritize", "focus", "plan", "calm", "deadline", "manage"] },

        // 9. Failure/Success (New)
        { id: 'hr_9', question: "What is your biggest professional achievement so far?", keywords: ["project", "award", "result", "impact", "proud", "learned"] },

        // 10. Closing (New)
        { id: 'hr_10', question: "Do you have any questions for us?", keywords: ["role", "culture", "technology", "team", "opportunity"] }
    ],
    Coding: [
        // 1. OOP
        { id: 'code_1', question: "Explain the concept of Object-Oriented Programming (OOP) and its main pillars.", keywords: ["object", "class", "inheritance", "polymorphism", "encapsulation", "abstraction"] },

        // 2. OS Concepts
        { id: 'code_2', question: "What is the difference between a Process and a Thread?", keywords: ["memory", "shared", "execution", "lightweight", "context", "multithreading"] },

        // 3. Complexity
        { id: 'code_3', question: "Explain Time Complexity and Space Complexity with an example.", keywords: ["big o", "notation", "memory", "execution", "time", "algorithm", "input"] },

        // 4. Data Structures
        { id: 'code_4', question: "What are Data Structures? Explain the difference between Stack and Queue.", keywords: ["lifo", "fifo", "push", "pop", "enqueue", "dequeue", "linear"] },

        // 5. Database
        { id: 'code_5', question: "What is a Database Index and why is it useful?", keywords: ["search", "speed", "query", "performance", "column", "table", "lookup"] },

        // 6. SQL vs NoSQL (New)
        { id: 'code_6', question: "What is the difference between SQL and NoSQL databases?", keywords: ["relational", "schema", "scaling", "document", "table", "structure"] },

        // 7. API (New)
        { id: 'code_7', question: "What is a REST API and how does it work?", keywords: ["http", "request", "response", "get", "post", "json", "endpoint"] },

        // 8. Git (New)
        { id: 'code_8', question: "Explain the basic Git commands and workflow.", keywords: ["commit", "push", "pull", "branch", "merge", "repository", "clone"] },

        // 9. Testing (New)
        { id: 'code_9', question: "Why is Unit Testing important in software development?", keywords: ["bug", "quality", "test", "verification", "code", "reliable"] },

        // 10. Cloud (New)
        { id: 'code_10', question: "What is Cloud Computing and what are its benefits?", keywords: ["server", "aws", "azure", "scale", "cost", "internet", "hosting"] }
    ]
};

export class InterviewManager {
    constructor(profile) {
        this.profile = profile;
        // Robust type selection: Handle "Technical", "Coding", or fallback to "HR"
        const typeKey = (profile.type === 'Technical' || profile.type === 'Coding') ? 'Coding' : 'HR';
        this.questions = QUESTION_BANKS[typeKey];

        console.log(`[Manager] Initialized for ${profile.type} (Using Bank: ${typeKey}) with ${this.questions.length} questions.`);

        this.currentStep = 0;
        this.scores = [];
        this.qaLog = [];
        this.isFinished = false;
        this.feedback = {
            strengths: [],
            improvements: []
        };
    }

    getGreeting() {
        return `Hello ${this.profile.name}. Welcome to the ${this.profile.type} interview. I will ask you ${this.questions.length} questions. Please answer clearly.`;
    }

    getNextQuestion() {
        if (this.currentStep < this.questions.length) {
            const q = this.questions[this.currentStep];
            this.lastQuestion = q;
            this.currentStep++;
            console.log("Advancing to Question:", this.currentStep, q.question);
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
        q.keywords.forEach(k => {
            if (responseLower.includes(k.toLowerCase())) matches++;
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

        this.scores.push(finalizedScore);

        // Log for Admin
        this.qaLog.push({
            question: q.question,
            answer: response,
            score: totalQScore.toFixed(1)
        });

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

        const overall = Math.round(avg('total') * 10) / 10; // 1 decimal

        return {
            overall: overall,
            technical: Math.round(avg('content') * 10) / 10,
            fluency: Math.round(avg('fluency') * 10) / 10,
            confidence: Math.round(avg('confidence') * 10) / 10,
            communication: Math.round(avg('fluency') * 10) / 10, // reuse fluency
            strengths: this.feedback.strengths.length ? this.feedback.strengths : ["Good attempt at answering questions."],
            areasForImprovement: this.feedback.improvements.length ? this.feedback.improvements : ["Elaborate more on technical details."],
            qa_log: this.qaLog
        };
    }
}
