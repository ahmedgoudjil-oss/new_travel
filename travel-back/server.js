// ✅ STEP 1: Load environment variables FIRST
require('dotenv').config();

// ✅ STEP 2: Then import modules that depend on env variables
const express = require('express');
const cors = require('cors');
const { getNorthDB, getSouthDB, getEastDB } = require('./src/config/db');
const routes = require('./src/routes');

// Debug: Verify env variables are loaded
console.log('🔍 Environment variables loaded:');
console.log('MONGO_URI_NORTH:', process.env.MONGO_URI_NORTH ? '✅ Set' : '❌ UNDEFINED');
console.log('MONGO_URI_SOUTH:', process.env.MONGO_URI_SOUTH ? '✅ Set' : '❌ UNDEFINED');
console.log('MONGO_URI_EAST:', process.env.MONGO_URI_EAST ? '✅ Set' : '❌ UNDEFINED');

const app = express();

const defaultAllowedOrigins = [
  'http://localhost:3000',
  'http://localhost:5173'
];

const envAllowedOrigins = (process.env.CORS_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const allowedOrigins = new Set([...defaultAllowedOrigins, ...envAllowedOrigins]);

// Middleware
app.use(cors({
  origin(origin, callback) {
    if (!origin) {
      return callback(null, true);
    }

    if (allowedOrigins.has(origin)) {
      return callback(null, true);
    }

    if (/^https:\/\/[a-z0-9-]+\.onrender\.com$/i.test(origin)) {
      return callback(null, true);
    }

    return callback(new Error(`CORS blocked for origin: ${origin}`));
  },
  credentials: true
}));
app.use(express.json());

// Routes
app.use('/api', routes);

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Distributed Backend Running',
    clusters: {
      north: 'Connected',
      south: 'Connected', 
      east: 'Connected'
    }
  });
});

const PORT = process.env.PORT || 5000;

// Initialize connections then start server
async function start() {
  try {
    // Test all 3 cluster connections
    await getNorthDB();
    await getSouthDB();
    await getEastDB();
    
    console.log('✅ All 3 clusters connected successfully');
    
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`🌍 Distributed System: North + South + East Clusters`);
      console.log(`📊 Fragmentation: Horizontal, Vertical, Mixed`);
    });
  } catch (error) {
    console.error('❌ Failed to connect to clusters:', error);
    process.exit(1);
  }
}

start();
