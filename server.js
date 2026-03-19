const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs').promises;

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('../public'));

// Data initialization
async function initData() {
    try {
        await fs.access(DATA_FILE);
    } catch {
        const initialData = {
            profile: {
                name: 'Nama Developer',
                bio: 'Fullstack Developer dengan pengalaman 3+ tahun dalam membangun aplikasi web modern.',
                image: 'https://via.placeholder.com/150?text=👤'
            },
            skills: [
                { name: 'HTML', icon: 'fab fa-html5', desc: 'Markup language untuk struktur web semantik dan responsif' },
                { name: 'CSS', icon: 'fab fa-css3-alt', desc: 'Styling modern dengan Flexbox, Grid, dan Animasi CSS' },
                { name: 'JavaScript', icon: 'fab fa-js-square', desc: 'ES6+ dengan Async/Await, DOM manipulation, dan API' },
                { name: 'Node.js', icon: 'fab fa-node-js', desc: 'Backend runtime dengan Express.js dan REST API' },
                { name: 'React', icon: 'fab fa-react', desc: 'Component-based UI dengan Hooks dan State Management' },
                { name: 'NestJS', icon: 'fas fa-server', desc: 'Framework Node.js progresif dengan TypeScript' },
                { name: 'Tailwind CSS', icon: 'fab fa-css3-alt', desc: 'Utility-first CSS framework untuk development cepat' },
                { name: 'Bootstrap', icon: 'fab fa-bootstrap', desc: 'Responsive CSS framework dengan components lengkap' },
                { name: 'MySQL', icon: 'fas fa-database', desc: 'Relational database dengan query optimization' },
                { name: 'MongoDB', icon: 'fab fa-database', desc: 'NoSQL database dengan schema flexible dan indexing' }
            ],
            projects: [
                { name: 'E-Commerce App', url: 'https://example.com/ecommerce', desc: 'Aplikasi belanja online dengan React dan Node.js' },
                { name: 'Task Manager', url: 'https://example.com/taskmanager', desc: 'Aplikasi manajemen tugas dengan real-time update' }
            ]
        };
        await fs.writeFile(DATA_FILE, JSON.stringify(initialData, null, 2));
    }
}

// API Routes
app.get('/api/data', async (req, res) => {
    try {
        const data = await fs.readFile(DATA_FILE, 'utf8');
        res.json(JSON.parse(data));
    } catch (error) {
        res.status(500).json({ error: 'Failed to load data' });
    }
});

app.post('/api/data', async (req, res) => {
    try {
        await fs.writeFile(DATA_FILE, JSON.stringify(req.body, null, 2));
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to save data' });
    }
});

// Start server
async function startServer() {
    await initData();
    app.listen(PORT, () => {
        console.log(`🚀 Server running at http://localhost:${PORT}`);
        console.log(`📁 Data file: ${DATA_FILE}`);
    });
}

startServer();