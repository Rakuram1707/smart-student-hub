const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Task = require('../models/Task');

// @route GET api/tasks
router.get('/', auth, async (req, res) => {
    try {
        const tasks = await Task.find({ user: req.user.id }).sort({ deadline: 1 });
        res.json(tasks);
    } catch (err) {
        res.status(500).send('Server error');
    }
});

// @route POST api/tasks
router.post('/', auth, async (req, res) => {
    const { title, subject, deadline, priority } = req.body;
    try {
        const newTask = new Task({
            user: req.user.id,
            title,
            subject,
            deadline,
            priority
        });
        const task = await newTask.save();
        res.json(task);
    } catch (err) {
        res.status(500).send('Server error');
    }
});

// @route PUT api/tasks/:id
router.put('/:id', auth, async (req, res) => {
    const { title, subject, deadline, priority, status } = req.body;
    try {
        let task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ msg: 'Task not found' });
        if (task.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

        task = await Task.findByIdAndUpdate(req.params.id, { $set: { title, subject, deadline, priority, status } }, { new: true });
        res.json(task);
    } catch (err) {
        res.status(500).send('Server error');
    }
});

// @route DELETE api/tasks/:id
router.delete('/:id', auth, async (req, res) => {
    try {
        let task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ msg: 'Task not found' });
        if (task.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

        await Task.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Task removed' });
    } catch (err) {
        res.status(500).send('Server error');
    }
});

module.exports = router;
