const mongoose = require('mongoose');

const PlaceSchema = new mongoose.Schema({
  title: String,
  description: String,
  region: String,
  category: String,
  lat: Number,
  lng: Number,
  images: [String],
  audioUrl: String,
  videoUrl: String,
  documents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Document' }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Place', PlaceSchema);
