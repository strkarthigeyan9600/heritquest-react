const Place = require('../models/Place');
const User = require('../models/User');

// Basic content-based filtering + simple re-rank by region and age
exports.getRecommendations = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    // simple filter: region + interests
    const q = { region: user.preferences.region };
    const candidates = await Place.find(q).limit(50);
    // naive scoring: match category to interests
    const scored = candidates.map(p => {
      let score = 0;
      if (user.preferences.interests?.includes(p.category)) score += 2;
      // age & other factors could adjust score
      return { place: p, score };
    });
    scored.sort((a, b) => b.score - a.score);
    res.json(scored.slice(0, 10).map(s => s.place));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
