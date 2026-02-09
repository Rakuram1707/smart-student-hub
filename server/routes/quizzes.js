const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Quiz = require('../models/Quiz');

// @route GET api/quizzes
router.get('/', auth, async (req, res) => {
    try {
        const quizzes = await Quiz.find();
        res.json(quizzes);
    } catch (err) {
        res.status(500).send('Server error');
    }
});

// @route POST api/quizzes (Staff only - but simplified for hackathon)
router.post('/', auth, async (req, res) => {
    const { title, subject, questions } = req.body;
    try {
        const newQuiz = new Quiz({ title, subject, questions });
        await newQuiz.save();
        res.json(newQuiz);
    } catch (err) {
        res.status(500).send('Server error');
    }
});

module.exports = router;
