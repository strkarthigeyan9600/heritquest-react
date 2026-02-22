const Document = require('../models/Document');
const ai = require('./aiService');
const { PineconeClient } = require('@pinecone-database/pinecone');

// In-memory vector store for demo. For production use Pinecone/FAISS.
let store = [];
let pinecone = null;
const PINECONE_INDEX = process.env.PINECONE_INDEX || 'heritquest-docs';

function cosine(a, b) {
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  return dot / (Math.sqrt(na) * Math.sqrt(nb) + 1e-12);
}

async function initPinecone() {
  if (!process.env.PINECONE_API_KEY || !process.env.PINECONE_ENV) return null;
  const client = new PineconeClient();
  await client.init({ apiKey: process.env.PINECONE_API_KEY, environment: process.env.PINECONE_ENV });
  pinecone = client;
  return pinecone;
}

async function indexAll() {
  const docs = await Document.find().limit(5000);
  store = [];
  await initPinecone();
  const pineIndex = pinecone ? pinecone.Index(PINECONE_INDEX) : null;
  for (const d of docs) {
    const text = d.text || '';
    const emb = await ai.embeddings(text.slice(0, 2000));
    if (emb) {
      store.push({ id: d._id.toString(), text, vector: emb, placeId: d.place, title: d.title });
      if (pineIndex) {
        try {
          await pineIndex.upsert({ upsertRequest: { vectors: [{ id: d._id.toString(), values: emb, metadata: { placeId: d.place, title: d.title } }] } });
        } catch (err) {
          console.warn('Pinecone upsert failed', err.message);
        }
      }
    }
  }
}

async function retrieveContext(query, topK = 5) {
  const qEmb = await ai.embeddings(query);
  if (!qEmb) return [];
  // Prefer Pinecone if available
  if (pinecone) {
    try {
      const idx = pinecone.Index(PINECONE_INDEX);
      const queryRes = await idx.query({ queryRequest: { topK, vector: qEmb, includeMetadata: true } });
      return (queryRes.matches || []).map(m => ({ id: m.id, score: m.score, text: m.metadata?.text || '', placeId: m.metadata?.placeId, title: m.metadata?.title }));
    } catch (err) {
      console.warn('Pinecone query failed', err.message);
    }
  }
  const scored = store.map(s => ({ ...s, score: cosine(qEmb, s.vector) }));
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, topK);
}

module.exports = { indexAll, retrieveContext, initPinecone };
