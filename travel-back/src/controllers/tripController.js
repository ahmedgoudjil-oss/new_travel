const { getNorthDB, getSouthDB, getEastDB } = require('../config/db');
const { normalizeTrip } = require('../data/tripCatalog');

// GET all trips (Global View - aggregates from 3 clusters)
exports.getAllTrips = async (req, res) => {
  try {
    const regionFilter = req.query.region;
    let trips = [];

    // Fetch from clusters in parallel for performance
    const fetchPromises = [];
    if (!regionFilter || regionFilter === 'All' || regionFilter === 'North') {
      fetchPromises.push(
        (async () => {
          const db = await getNorthDB();
          return db.collection('Trips_North').find({}).toArray();
        })().catch(err => { console.error('North cluster error:', err); return []; })
      );
    }
    if (!regionFilter || regionFilter === 'All' || regionFilter === 'South') {
      fetchPromises.push(
        (async () => {
          const db = await getSouthDB();
          return db.collection('Trips_South').find({}).toArray();
        })().catch(err => { console.error('South cluster error:', err); return []; })
      );
    }
    if (!regionFilter || regionFilter === 'All' || regionFilter === 'East') {
      fetchPromises.push(
        (async () => {
          const db = await getEastDB();
          return db.collection('Trips_East').find({}).toArray();
        })().catch(err => { console.error('East cluster error:', err); return []; })
      );
    }

    const results = await Promise.all(fetchPromises);
    trips = results.flat().map(normalizeTrip);

    res.json(trips);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET single trip by ID (searches all 3 clusters)
exports.getTripById = async (req, res) => {
  try {
    const tripId = parseInt(req.params.id);
    let trip = null;

    // Search North
    {
      const db = await getNorthDB();
      trip = await db.collection('Trips_North').findOne({ tripId });
    }
    if (trip) return res.json(normalizeTrip(trip));

    // Search South
    {
      const db = await getSouthDB();
      trip = await db.collection('Trips_South').findOne({ tripId });
    }
    if (trip) return res.json(normalizeTrip(trip));

    // Search East
    {
      const db = await getEastDB();
      trip = await db.collection('Trips_East').findOne({ tripId });
    }
    if (trip) return res.json(normalizeTrip(trip));

    res.status(404).json({ message: "Trip not found in any cluster" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
