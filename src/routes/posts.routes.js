const express = require('express');
const router = express.Router();
const { getAllPosts, getPostById } = require('../controllers/posts.controller');

router.get('/', getAllPosts);
router.get('/:postId', getPostById); // dynamic route

module.exports = router;