export class InterviewDatabase {
    constructor() {
        this.dbName = 'InterviewAI_DB';
        this.version = 2;
        this.storeName = 'reports';
        this.db = null;
        // Dynamically detect the server IP from the current browser URL
        const hostname = window.location.hostname === 'localhost' ? 'localhost' : window.location.hostname;
        this.apiUrl = `http://${hostname}:3001/api`;
    }

    async init() {
        if (this.db) return this.db;
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, this.version);

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains(this.storeName)) {
                    db.createObjectStore(this.storeName, { keyPath: 'id', autoIncrement: true });
                }
                if (!db.objectStoreNames.contains('users')) {
                    db.createObjectStore('users', { keyPath: 'email' });
                }
            };

            request.onsuccess = (event) => {
                this.db = event.target.result;
                resolve(this.db);
            };

            request.onerror = (event) => reject(event.target.error);
        });
    }

    // New Server Sync Methods
    async saveReport(report) {
        // 1. Sync to Server first for all computers to see
        try {
            await fetch(`${this.apiUrl}/reports`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(report)
            });
        } catch (e) {
            console.warn("Server sync failed, saving locally only:", e);
        }

        // 2. Local Fallback
        const db = await this.init();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction([this.storeName], 'readwrite');
            const store = transaction.objectStore(this.storeName);
            const request = store.add(report);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async getAllReports() {
        // Try server first
        try {
            const response = await fetch(`${this.apiUrl}/reports`);
            if (response.ok) return await response.json();
        } catch (e) {
            console.warn("Using local reports (server unreachable):", e);
        }

        // Fallback to Local
        const db = await this.init();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction([this.storeName], 'readonly');
            const store = transaction.objectStore(this.storeName);
            const request = store.getAll();
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async registerUser(user) {
        // 1. Sync to Server
        try {
            const response = await fetch(`${this.apiUrl}/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(user)
            });
            if (!response.ok) throw new Error("Sync failed");
        } catch (e) {
            console.warn("User sync to server failed:", e);
        }

        // 2. Local fallback for current machine
        const db = await this.init();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(['users'], 'readwrite');
            const store = transaction.objectStore('users');
            const request = store.add(user);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(new Error("User with this email already exists locally"));
        });
    }

    async loginUser(email, password) {
        // 1. Try server login (allows login across computers)
        try {
            const response = await fetch(`${this.apiUrl}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            if (response.ok) return await response.json();
        } catch (e) {
            console.warn("Server login failed, trying local database:", e);
        }

        // 2. Local fallback
        const db = await this.init();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(['users'], 'readonly');
            const store = transaction.objectStore('users');
            const request = store.get(email);
            request.onsuccess = () => {
                const user = request.result;
                if (user && user.password === password) {
                    resolve(user);
                } else {
                    resolve(null);
                }
            };
            request.onerror = () => reject(request.error);
        });
    }

    async searchReports(query) {
        const reports = await this.getAllReports();
        const lowQuery = query.toLowerCase();
        return (reports || []).filter(r =>
            r.profile?.name?.toLowerCase().includes(lowQuery) ||
            (r.profile?.usn && r.profile.usn.toLowerCase().includes(lowQuery))
        );
    }

    async getStudentReports(studentEmail) {
        const reports = await this.getAllReports();
        return (reports || []).filter(r => r.studentEmail === studentEmail);
    }
}

export const db = new InterviewDatabase();
