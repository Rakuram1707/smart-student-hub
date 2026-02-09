const mongoose = require('mongoose');

const QuizSchema = new mongoose.Schema({
    subject: { type: String, required: true },
    title: { type: String, required: true },
    questions: [{
        questionText: { type: String, required: true },
        options: [{ type: String, required: true }],
        correctAnswer: { type: Number, required: true } // Index of options
    }]
});

module.exports = mongoose.model('Quiz', QuizSchema);
