const Place = require('../models/Place');
const Document = require('../models/Document');

exports.listPlaces = async (req, res) => {
  try {
    const q = {};
    if (req.query.region) q.region = req.query.region;
    const places = await Place.find(q).limit(200);
    res.json(places);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPlaceById = async (req, res) => {
  try {
    const place = await Place.findById(req.params.id).populate('documents');
    if (!place) return res.status(404).json({ message: 'Not found' });
    res.json(place);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
