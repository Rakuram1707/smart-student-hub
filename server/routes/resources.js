const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Resource = require('../models/Resource');

// @route GET api/resources
router.get('/', auth, async (req, res) => {
    try {
        const resources = await Resource.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json(resources);
    } catch (err) {
        res.status(500).send('Server error');
    }
});

// @route POST api/resources
router.post('/', auth, async (req, res) => {
    const { title, subject, type, url } = req.body;
    try {
        const newResource = new Resource({
            user: req.user.id,
            title,
            subject,
            type,
            url
        });
        const resource = await newResource.save();
        res.json(resource);
    } catch (err) {
        res.status(500).send('Server error');
    }
});

// @route PUT api/resources/:id
router.put('/:id', auth, async (req, res) => {
    const { title, subject, type, url, isFavorite } = req.body;
    try {
        let resource = await Resource.findById(req.params.id);
        if (!resource) return res.status(404).json({ msg: 'Resource not found' });
        if (resource.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

        resource = await Resource.findByIdAndUpdate(req.params.id, { $set: { title, subject, type, url, isFavorite } }, { new: true });
        res.json(resource);
    } catch (err) {
        res.status(500).send('Server error');
    }
});

// @route DELETE api/resources/:id
router.delete('/:id', auth, async (req, res) => {
    try {
        let resource = await Resource.findById(req.params.id);
        if (!resource) return res.status(404).json({ msg: 'Resource not found' });
        if (resource.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

        await Resource.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Resource removed' });
    } catch (err) {
        res.status(500).send('Server error');
    }
});

module.exports = router;
