const mongoose = require('mongoose');

const ResourceSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    subject: { type: String, required: true },
    type: { type: String, enum: ['PDF', 'URL', 'File'], default: 'URL' },
    url: { type: String, required: true },
    isFavorite: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Resource', ResourceSchema);
