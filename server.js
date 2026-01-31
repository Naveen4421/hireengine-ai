import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;
const DB_FILE = path.join(__dirname, 'db.json');

app.use(cors());
app.use(bodyParser.json());

// Request logging
app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
    next();
});

// Initialize dummy DB if not exists
if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ users: [], reports: [] }, null, 2));
}

const readDB = () => JSON.parse(fs.readFileSync(DB_FILE));
const writeDB = (data) => fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));

// Auth Endpoints
app.post('/api/register', (req, res) => {
    const { users, reports } = readDB();
    const newUser = req.body;

    if (users.find(u => u.email === newUser.email)) {
        return res.status(400).json({ error: "User already exists" });
    }

    users.push(newUser);
    writeDB({ users, reports });
    res.json({ success: true });
});

app.post('/api/login', (req, res) => {
    const { users } = readDB();
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        res.json(user);
    } else {
        res.status(401).json({ error: "Invalid credentials" });
    }
});

// Report Endpoints
app.post('/api/reports', (req, res) => {
    const { users, reports } = readDB();
    const newReport = { ...req.body, id: Date.now() };
    reports.push(newReport);
    writeDB({ users, reports });
    res.json(newReport);
});

app.get('/api/reports', (req, res) => {
    const { reports } = readDB();
    res.json(reports);
});

process.on('uncaughtException', (err) => {
    console.error('CRITICAL ERROR:', err);
});

app.listen(PORT, '0.0.0.0', (err) => {
    if (err) {
        console.error('Server failed to start:', err);
        return;
    }
    console.log(`Shared Storage Server running on http://localhost:${PORT}`);
    console.log(`Network access: http://10.100.52.11:${PORT}`);
});

// Prevent process from exiting
setInterval(() => { }, 1000 * 60 * 60);
