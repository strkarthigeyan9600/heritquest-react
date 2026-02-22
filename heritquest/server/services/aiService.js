const fetch = require('node-fetch');
const AWS = require('aws-sdk');

const OPENAI = process.env.OPENAI_API_KEY;

// AWS clients
const s3 = process.env.S3_BUCKET ? new AWS.S3({ region: process.env.S3_REGION }) : null;
const polly = process.env.TTS_PROVIDER === 'aws' ? new AWS.Polly({ region: process.env.S3_REGION }) : null;

async function embeddings(text) {
  if (!OPENAI) throw new Error('OPENAI_API_KEY missing');
  const res = await fetch('https://api.openai.com/v1/embeddings', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${OPENAI}`
    },
    body: JSON.stringify({ model: 'text-embedding-3-small', input: text })
  });
  const data = await res.json();
  return data.data?.[0]?.embedding;
}

async function generateText(prompt) {
  if (!OPENAI) throw new Error('OPENAI_API_KEY missing');
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${OPENAI}`
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 800
    })
  });
  const data = await res.json();
  return data.choices?.[0]?.message?.content || '';
}

function buildStoryPrompt(query, docs = [], meta = {}) {
  const ctx = docs.map((d, i) => `Context ${i + 1}: ${d.text ? d.text.slice(0, 800) : ''}`).join('\n\n');
  return `You are an expert cultural historian. User question: "${query}"\n\nUse the following context to craft an engaging narrative-style answer, include timeline, significance and a reflective question. Context:\n${ctx}`;
}

async function textToSpeech(text, opts = {}) {
  // If AWS Polly configured, synthesize and upload to S3 and return presigned URL
  if (polly && s3 && process.env.S3_BUCKET) {
    const params = {
      OutputFormat: 'mp3',
      Text: text,
      VoiceId: opts.voice || 'Aditi'
    };
    const out = await polly.synthesizeSpeech(params).promise();
    if (!out || !out.AudioStream) return null;
    const key = `tts/${Date.now()}-${Math.random().toString(36).slice(2,8)}.mp3`;
    await s3.putObject({ Bucket: process.env.S3_BUCKET, Key: key, Body: out.AudioStream, ContentType: 'audio/mpeg' }).promise();
    const url = s3.getSignedUrl('getObject', { Bucket: process.env.S3_BUCKET, Key: key, Expires: 60 * 60 * 24 });
    return url;
  }

  // Fallback: return inline data URL (limited)
  return `data:audio/mpeg;base64,${Buffer.from(text).toString('base64').slice(0,200)}`;
}

module.exports = { embeddings, generateText, buildStoryPrompt, textToSpeech };
