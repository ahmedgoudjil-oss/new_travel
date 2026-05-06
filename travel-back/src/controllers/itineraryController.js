const { getNorthDB, getSouthDB, getEastDB } = require('../config/db');

// GET distributed itinerary (simulates PL/SQL procedure across clusters)
exports.generateItinerary = async (req, res) => {
  try {
    const touristId = parseInt(req.params.touristId);
    
    // 1. Get tourist name from Central/North Cluster (vertical fragment)
    const northDB = await getNorthDB();
    const tourist = await northDB.collection('Tourist_Basic')
      .findOne({ touristId });
    
    if (!tourist) {
      return res.status(404).json({ message: "Tourist not found" });
    }

    // 2. Find booking across ALL clusters (horizontal search)
    let booking = null;
    let trip = null;
    let region = '';
    let targetDB = null;

    const regions = ['North', 'South', 'East'];
    const getters = { North: getNorthDB, South: getSouthDB, East: getEastDB };

    for (const r of regions) {
      const db = await getters[r]();
      const b = await db.collection(`Booking_Info_${r}`).findOne({ touristId });
      
      if (b) {
        booking = b;
        region = r;
        targetDB = db;
        
        // Get trip details from same cluster
        trip = await db.collection(`Trips_${r}`).findOne({ tripId: b.tripId });
        break;
      }
    }

    if (!booking || !trip) {
      return res.status(404).json({ message: "No active booking found" });
    }

    // 3. Get guide and event from the same regional cluster
    const guide = await targetDB.collection('Guides')
      .findOne({ region });
    
    const event = await targetDB.collection('CulturalEvents')
      .findOne({ 
        region,
        date: { $gte: trip.start, $lte: trip.end }
      });

    // 4. Return unified itinerary (distributed procedure result)
    res.json({
      tourist: tourist.name,
      trip: { 
        title: trip.title, 
        region: trip.region,
        start: trip.start,
        end: trip.end
      },
      guide: guide?.name || "Not assigned",
      event: event?.name || "No events scheduled",
      bookingId: booking.bookingId
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};