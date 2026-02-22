const express = require('express');
const router = express.Router();
const { listPlaces, getPlaceById } = require('../controllers/placeController');

router.get('/', listPlaces);
router.get('/:id', getPlaceById);

module.exports = router;
