const express = require('express');
const serverless = require('serverless-http');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getStore } = require('@netlify/blobs');

const app = express();
const router = express.Router();

app.use(cors());
app.use(express.json());

// Helper function to get/save data from Netlify Blobs
const getBlobStore = () => getStore('user-data');

async function getUsers() {
    const store = getBlobStore();
    const data = await store.get('all_users', { type: 'json' });
    return data || [];
}

async function saveUsers(users) {
    const store = getBlobStore();
    await store.setJSON('all_users', users);
}

// --- RESUME ANALYZER ROUTE ---
router.post('/resume/analyze', (req, res) => {
    setTimeout(() => {
        res.json({
            score: 85,
            summary: "Your resume demonstrates strong technical proficiency...",
            missingKeywords: ["AWS Lambda", "CI/CD"],
            foundKeywords: ["React.js", "Node.js"],
            improvements: ["Quantify achievements", "Add LinkedIn link"]
        });
    }, 1500);
});

// --- REGISTER ROUTE ---
router.post('/auth/register', async (req, res) => {
    try {
        const { fullName, email, password, professionalTitle, keySkills } = req.body;
        const users = await getUsers();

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
        await saveUsers(users);

        const token = jwt.sign({ id: newUser.id }, "SECRET_KEY", { expiresIn: '1h' });
        res.json({ success: true, token, isNewUser: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server Error" });
    }
});

// --- LOGIN ROUTE ---
router.post('/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const users = await getUsers();
        const user = users.find(u => u.email === email);
        
        if (!user) return res.status(400).json({ success: false, message: "User not found" });
        
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ success: false, message: "Wrong password" });
        
        const token = jwt.sign({ id: user.id }, "SECRET_KEY", { expiresIn: '1h' });
        const wasNew = user.isNewUser;
        
        if (wasNew) {
            user.isNewUser = false;
            await saveUsers(users);
        }

        res.json({ success: true, token, isNewUser: wasNew });
    } catch (err) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
});

app.use('/.netlify/functions/api', router);
module.exports.handler = serverless(app);