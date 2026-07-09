const express = require('express');
const router = express.Router();
const { addPost, fetchAllPosts, fetchPostById, editPost, removePost } = require('../controllers/postController');
const verifyToken = require('../middleware/authMiddleware');

router.post('/', verifyToken, addPost);
router.get('/', fetchAllPosts);
router.get('/:id', fetchPostById);
router.put('/:id', verifyToken, editPost);
router.delete('/:id', verifyToken, removePost);

module.exports = router;