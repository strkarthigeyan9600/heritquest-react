const mongoose = require('mongoose');

const PreferenceSchema = new mongoose.Schema({
  language: { type: String, default: 'en' },
  region: { type: String, default: 'India' },
  interests: [String],
  age: Number
});

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  preferences: PreferenceSchema,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
