const express = require('express');
const app = express();

const postsRouter = require('./routes/posts.routes');

console.log("✅ index.js loaded"); // Debug log

// Mount posts router
app.use('/api/v1/posts', postsRouter);

app.get('/', (req, res) => {
    console.log("➡️ GET / hit"); // Debug log
    res.send('<h1>Welcome to Blogify API</h1><p><a href="/api/v1/posts">View posts</a></p>');
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
});