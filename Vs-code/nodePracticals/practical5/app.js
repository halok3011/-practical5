require('dotenv').config(); // load .env FIRST
const express = require('express');
const app = express();
// CRITICAL: use process.env.PORT — cloud assigns it dynamically✔
const PORT = process.env.PORT || 3000;
app.use(express.json());
// Existing routes
app.get('/', (req, res) => {
res.json({
app : process.env.APP_NAME || 'CAP919 App',
env : process.env.NODE_ENV || 'development',
status : 'running',
time : new Date().toISOString()
});
});
app.get('/about', (req, res) => {
res.json({ message: 'CAP919 Node.js Practical App' });
});
// NEW FEATURE — added before redeployment✔
app.get('/status', (req, res) => {
res.json({
uptime : process.uptime().toFixed(2) + ' seconds',
memory : process.memoryUsage().heapUsed,
nodeVer : process.version
});
});
app.listen(PORT, () => console.log(`Server on port ${PORT}`));