const ai = require('../services/aiService');
const { retrieveContext } = require('../services/vectorStore');

exports.chatHandler = async (req, res) => {
  try {
    const { query, userId, voice } = req.body;
    // 1. Detect language / intent — simple placeholder
    // 2. Retrieve context via vector store
    const docs = await retrieveContext(query, 5);
    // 3. Build prompt
    const prompt = ai.buildStoryPrompt(query, docs, { userId });
    // 4. Generate text from LLM
    const text = await ai.generateText(prompt);
    // 5. Convert to speech (TTS) — return a presigned URL or base64 link
    const audioUrl = await ai.textToSpeech(text, { voice: voice || 'Aditi' });
    // 6. Suggested places from docs
    const suggestedPlaces = docs.map(d => ({ id: d.placeId, title: d.title })).slice(0, 6);
    res.json({ text, audioUrl, suggestedPlaces });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
