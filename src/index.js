const express = require('express');
const app = express();

const postsRouter = require('./routes/posts.routes');

app.use('/api/v1/posts', postsRouter);

app.get('/', (req, res) => {
    res.send('Welcome to Blogify API');
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
});