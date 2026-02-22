require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Place = require('../models/Place');
const Document = require('../models/Document');

async function seed() {
  await connectDB();
  await Place.deleteMany({});
  await Document.deleteMany({});
  const places = [
    {
      title: 'Meenakshi Amman Temple',
      description: 'Historic temple in Madurai, Tamil Nadu.',
      region: 'Tamil Nadu',
      category: 'Temple',
      lat: 9.919, lng: 78.119,
      images: [],
    },
    {
      title: 'Hampi',
      description: 'Ruins of Vijayanagara Empire, Karnataka.',
      region: 'Karnataka',
      category: 'Fort',
      lat: 15.335, lng: 76.460,
      images: [],
    }
  ];
  const created = await Place.insertMany(places);
  const docs = [];
  docs.push({ title: 'Meenakshi doc', text: 'Meenakshi Amman Temple history and festival description...', place: created[0]._id });
  docs.push({ title: 'Hampi doc', text: 'Hampi historical overview and cultural significance...', place: created[1]._id });
  await Document.insertMany(docs);
    console.log('Seeded sample places and docs');
    // Try to index into vector store (Pinecone or in-memory) if available
    try {
      const { indexAll } = require('../services/vectorStore');
      await indexAll();
      console.log('Indexed documents into vector store');
    } catch (err) {
      console.warn('Indexing failed', err.message);
    }
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
