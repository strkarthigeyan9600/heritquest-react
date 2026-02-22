# HeritQuest — AI-Powered Cultural Heritage Explorer

This repository contains a minimal, production-oriented scaffold for HeritQuest — a MERN application with AI storytelling, RAG retrieval, TTS, and an interactive map.

Structure:

- `server/` — Node.js + Express backend, MongoDB models, AI + RAG services
- `client/` — React frontend (Tailwind CSS), pages for map, chat, place details

See `.env.example` for required environment variables and the setup steps below.

Quick start (development):

1. Install dependencies

```bash
cd heritquest/server
npm install
cd ../client
npm install
```

2. Configure environment variables (use `.env.example`)

3. Start MongoDB locally (or use MongoDB Atlas)

4. Seed sample data (optional)

```bash
cd heritquest/server
npm run seed
```

5. Run server and client

```bash
cd heritquest/server
npm run dev
cd ../client
npm start
```

Deployment notes: You can deploy the `server` to Render / AWS / Heroku and the `client` to Vercel/Netlify. Configure cloud storage (S3) for audio/video assets and set API keys in environment. For Pinecone vector DB, set `PINECONE_API_KEY`, `PINECONE_ENV` and `PINECONE_INDEX`.

CI / Testing
 - The server has `npm run dev` and `npm start`. Add CI workflows to run linting and tests. Example GitHub Actions workflow is included in `.github/workflows/ci.yml` to run basic install and simple smoke checks.

Pinecone / FAISS
 - The project includes a Pinecone integration example. If you provide Pinecone credentials, seeds will upsert documents into the configured index. For an on-prem FAISS vector store, create a Python script to index the same documents and expose a retrieval endpoint.

One-line summary: HeritQuest uses a MERN-based architecture integrated with AI storytelling, RAG retrieval, voice interaction, multilingual support, and interactive maps to transform cultural learning into an immersive digital experience.
