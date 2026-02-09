const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth.js'));
app.use('/api/tasks', require('./routes/tasks.js'));
app.use('/api/notes', require('./routes/notes.js'));
app.use('/api/resources', require('./routes/resources.js'));
app.use('/api/quizzes', require('./routes/quizzes.js'));
app.use('/api/shared', require('./routes/shared.js'));

// Basic Route
app.get('/', (req, res) => {
    res.send('Smart Study Hub API is running...');
});

// Database connection
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/smartstudyhub';
mongoose.connect(mongoURI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
