const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const fs = require('fs-extra');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const DB_FILE = path.join(__dirname, 'users.json');

const initDB = async () => {
    try {
        const exists = await fs.pathExists(DB_FILE);
        if (!exists) {
            await fs.writeJson(DB_FILE, []);
            console.log("✅ users.json file created successfully.");
        }
    } catch (err) {
        console.error("Error initializing local file DB:", err);
    }
};
initDB();

const getDB = async () => await fs.readJson(DB_FILE);
const saveDB = async (data) => await fs.writeJson(DB_FILE, data, { spaces: 2 });

// --- NEW RESUME ANALYZER ROUTE ---
app.post('/api/resume/analyze', (req, res) => {
    // Simulating a slight delay for processing
    setTimeout(() => {
        res.json({
            score: 85,
            summary: "Your resume demonstrates strong technical proficiency in full-stack development. The layout is clean and professional, though certain high-impact keywords related to cloud architecture are missing.",
            missingKeywords: ["AWS Lambda", "Kubernetes", "CI/CD Pipelines", "System Design"],
            foundKeywords: ["React.js", "Node.js", "MongoDB", "TypeScript", "REST APIs"],
            improvements: [
                "Quantify your achievements using metrics (e.g., 'Improved performance by 20%').",
                "Add a dedicated 'Core Competencies' section for better ATS readability.",
                "Ensure your contact information includes a LinkedIn profile link."
            ]
        });
    }, 1500);
});

// --- REGISTER ROUTE ---
app.post('/api/auth/register', async (req, res) => {
    try {
        const { fullName, email, password, professionalTitle, keySkills } = req.body;
        const users = await getDB();
        if (users.find(u => u.email === email)) {
            return res.status(400).json({ success: false, message: "User already exists" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = {
            id: Date.now(),
            fullName, email, password: hashedPassword, professionalTitle,
            keySkills: keySkills ? keySkills.split(',') : [],
            isNewUser: true
        };
        users.push(newUser);
        await saveDB(users);
        const token = jwt.sign({ id: newUser.id }, "SECRET_KEY", { expiresIn: '1h' });
        res.json({ success: true, token, isNewUser: true });
    } catch (err) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
});

// --- LOGIN ROUTE ---
app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const users = await getDB();
        const user = users.find(u => u.email === email);
        if (!user) return res.status(400).json({ success: false, message: "User not found" });
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ success: false, message: "Wrong password" });
        const token = jwt.sign({ id: user.id }, "SECRET_KEY", { expiresIn: '1h' });
        const wasNew = user.isNewUser;
        if (wasNew) {
            user.isNewUser = false;
            await saveDB(users);
        }
        res.json({ success: true, token, isNewUser: wasNew });
    } catch (err) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));