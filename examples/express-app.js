/**
 * Example: Express application with logging
 * 
 * Install Express first:
 *   npm install express
 * 
 * Usage:
 *   node express-app.js > app.log 2>&1 &
 *   node ../server.js --log app.log --title "Express App Logs"
 */

const express = require('express');
const app = express();
const port = 3000;

// Custom logging middleware
app.use((req, res, next) => {
    const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
    console.log(`${timestamp} ℹ️ ${req.method} ${req.path} - ${req.ip}`);
    next();
});

// Routes
app.get('/', (req, res) => {
    console.log('✅ Homepage accessed');
    res.send('Hello World!');
});

app.get('/api/users', (req, res) => {
    console.log('ℹ️ Fetching users from database');
    res.json({ users: ['Alice', 'Bob', 'Charlie'] });
});

app.get('/api/error', (req, res) => {
    console.log('❌ Simulated error endpoint accessed');
    res.status(500).json({ error: 'Internal Server Error' });
});

// Error handling
app.use((err, req, res, next) => {
    console.error(`❌ Error: ${err.message}`);
    res.status(500).send('Something broke!');
});

// Start server
app.listen(port, () => {
    console.log(`✅ Express server started on port ${port}`);
    console.log(`ℹ️ Access the app at http://localhost:${port}`);
    console.log(`ℹ️ View logs at http://localhost:8022 (after starting log viewer)`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('⚠️ Received SIGINT signal');
    console.log('ℹ️ Closing server...');
    process.exit(0);
});
