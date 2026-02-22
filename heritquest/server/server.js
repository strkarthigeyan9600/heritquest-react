require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const bodyParser = require('body-parser');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const placeRoutes = require('./routes/places');
const chatRoutes = require('./routes/chat');
const recRoutes = require('./routes/recommendations');
const { indexAll } = require('./services/vectorStore');

const rateLimit = require('express-rate-limit');
const compression = require('compression');

const app = express();
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(compression());
app.use(bodyParser.json({ limit: '2mb' }));

// simple global rate limit
const limiter = rateLimit({ windowMs: 60 * 1000, max: 120 });
app.use(limiter);

connectDB();

// build in-memory/Pinecone index at startup (best-effort)
indexAll().then(() => console.log('Vector store indexed')).catch(err => console.warn('Vector index failed', err.message));

app.use('/api/auth', authRoutes);
app.use('/api/places', placeRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/recommendations', recRoutes);

app.get('/', (req, res) => res.json({ ok: true, service: 'HeritQuest API' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
