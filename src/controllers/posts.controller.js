// src/controllers/posts.controller.js

// GET /api/v1/posts
const getAllPosts = (req, res) => {
    const posts = [
        { id: 1, title: "First Post" },
        { id: 2, title: "Second Post" }
    ];

    res.status(200).json({
        success: true,
        data: posts
    });
};

// GET /api/v1/posts/:id
const getPostById = (req, res) => {
    const { id } = req.params;
    const post = { id, title: `Post ${id}` };

    res.status(200).json({
        success: true,
        data: post
    });
};

module.exports = {
    getAllPosts,
    getPostById
};