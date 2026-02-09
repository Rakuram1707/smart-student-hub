const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Task = require('../models/Task');
const Note = require('../models/Note');
const Comment = require('../models/Comment');

// @route GET api/shared
router.get('/', auth, async (req, res) => {
    try {
        const sharedTasks = await Task.find({ isShared: true }).populate('user', 'name');
        const sharedNotes = await Note.find({ isShared: true }).populate('user', 'name');
        res.json({ tasks: sharedTasks, notes: sharedNotes });
    } catch (err) {
        res.status(500).send('Server error');
    }
});

// @route POST api/shared/comment
router.post('/comment', auth, async (req, res) => {
    const { targetId, text } = req.body;
    try {
        const newComment = new Comment({
            user: req.user.id,
            userName: req.body.userName, // Simplified
            targetId,
            text
        });
        await newComment.save();
        res.json(newComment);
    } catch (err) {
        res.status(500).send('Server error');
    }
});

// @route GET api/shared/comments/:targetId
router.get('/comments/:targetId', auth, async (req, res) => {
    try {
        const comments = await Comment.find({ targetId: req.params.targetId }).sort({ createdAt: -1 });
        res.json(comments);
    } catch (err) {
        res.status(500).send('Server error');
    }
});

module.exports = router;
