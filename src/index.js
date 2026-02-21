// src/index.js
const express = require('express');
const app = express();

// Import posts router
const postsRouter = require('./routes/posts.routes');

// Mount router at /api/v1/posts
app.use('/api/v1/posts', postsRouter);

app.get('/', (req, res) => {
  res.send('Welcome to Blogify API');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});