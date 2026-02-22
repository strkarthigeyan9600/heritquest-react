const mongoose = require('mongoose');

const DocumentSchema = new mongoose.Schema({
  title: String,
  text: String,
  language: { type: String, default: 'en' },
  place: { type: mongoose.Schema.Types.ObjectId, ref: 'Place' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Document', DocumentSchema);
