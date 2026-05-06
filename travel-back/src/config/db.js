const { MongoClient } = require('mongodb');
require('dotenv').config();

const config = {
  north: { uri: process.env.MONGO_URI_NORTH, dbName: 'north_db' },
  south: { uri: process.env.MONGO_URI_SOUTH, dbName: 'south_db' },
  east: { uri: process.env.MONGO_URI_EAST, dbName: 'east_db' }
};

const clients = {};

// Connect to a specific cluster
async function connectToRegion(region) {
  if (!clients[region]) {
    const client = new MongoClient(config[region].uri);
    await client.connect();
    clients[region] = client.db(config[region].dbName);
    console.log(`✅ Connected to ${region.toUpperCase()} Cluster`);
  }
  return clients[region];
}

// Helper functions for controllers
async function getNorthDB() { return await connectToRegion('north'); }
async function getSouthDB() { return await connectToRegion('south'); }
async function getEastDB() { return await connectToRegion('east'); }

// Get DB by region name (case-insensitive)
async function getDBByRegion(regionName) {
  const region = regionName.toLowerCase();
  if (region === 'north') return await getNorthDB();
  if (region === 'south') return await getSouthDB();
  if (region === 'east') return await getEastDB();
  throw new Error(`Unknown region: ${regionName}`);
}

module.exports = { getNorthDB, getSouthDB, getEastDB, getDBByRegion };