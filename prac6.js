// Simple Node.js web server using Express to serve different content based on URL
const express = require('express');
const app = express();
const port = 3000;

app.get(['/', '/home'], (req, res) => {
    res.status(200).send('<h1>Welcome to the Home Page</h1><p>This is the main content of our Node.js server.</p>');
});

app.get('/about', (req, res) => {
    res.status(200).send('<h1>About Us</h1><p>We are learning Advanced Web Development (MCA).</p>');
});

app.get('/contact', (req, res) => {
    res.status(200).send('<h1>Contact Page</h1><p>Email us at: student@university.edu</p>');
});

// 404 handler for other routes
app.use((req, res) => {
    res.status(404).send('<h1 style="color: red;">404 - Page Not Found</h1><p>The URL you requested does not exist.</p>');
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
