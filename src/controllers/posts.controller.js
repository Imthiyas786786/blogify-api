const getAllPosts = (req, res) => {
    res.status(200).json({ message: 'List of posts' });
};

module.exports = { getAllPosts };