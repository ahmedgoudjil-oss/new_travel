const { getNorthDB, getSouthDB, getEastDB } = require('../config/db');

exports.createBooking = async (req, res) => {
  try {
    console.log('📥 Booking request received:', req.body);
    const { name, email, phone, tripId, amount, guests } = req.body;
    
    // ✅ ADD: Handle touristId - create new or use existing
    let touristId = Date.now(); // Default: generate new ID
    const northDB = await getNorthDB(); // Tourists stored in North/Central cluster
    
    // Check if tourist already exists (by phone)
    const existingContact = await northDB.collection('Tourist_Contact').findOne({ contact: phone });
    if (existingContact) {
      touristId = existingContact.touristId;
      console.log(`👤 Using existing tourist ID: ${touristId}`);
    } else {
      // ✅ VERTICAL FRAGMENTATION: Store new tourist in two collections
      console.log(`👤 Creating new tourist ID: ${touristId}`);
      
      // Fragment A: Basic Info (public)
      await northDB.collection('Tourist_Basic').insertOne({
        touristId,
        name,
        email
      });
      
      // Fragment B: Contact Info (sensitive)
      await northDB.collection('Tourist_Contact').insertOne({
        touristId,
        nationality: "Not specified", // Can be added to form later
        contact: phone
      });
    }
    
    // 1. Find which CLUSTER holds this trip
    let targetDB = null;
    let region = '';
    
    const regions = ['North', 'South', 'East'];
    const getters = { North: getNorthDB, South: getSouthDB, East: getEastDB };
    
    for (const r of regions) {
      try {
        const db = await getters[r]();
        const trip = await db.collection(`Trips_${r}`).findOne({ tripId });
        if (trip) {
          targetDB = db;
          region = r;
          console.log(`✅ Found trip ${tripId} in ${region} cluster`);
          break;
        }
      } catch (err) {
        console.error(`❌ Error checking ${region} cluster:`, err.message);
        // Continue to next region
      }
    }

    if (!targetDB) {
      console.error('❌ Trip not found in any cluster');
      return res.status(404).json({ message: "Trip not found in any cluster" });
    }

    // 2. Generate booking ID
    const bookingId = Date.now();
    console.log(`🎫 Generated bookingId: ${bookingId}`);

    // 3. VERTICAL SPLIT: Create two fragments
    const bookingInfo = {
      bookingId,
      touristId,  // ✅ NOW DEFINED - from above logic
      tripId,
      guests,
      createdAt: new Date()
    };

    const bookingAmount = {
      bookingId,
      amount,
      currency: "DZD",
      updatedAt: new Date()
    };

    // 4. Insert into target cluster
    console.log(`💾 Inserting into Booking_Info_${region}...`);
    await targetDB.collection(`Booking_Info_${region}`).insertOne(bookingInfo);
    
    console.log(`💾 Inserting into Booking_Amount_${region}...`);
    await targetDB.collection(`Booking_Amount_${region}`).insertOne(bookingAmount);

    console.log(`✅ Booking ${bookingId} created successfully in ${region} cluster`);
    
    res.status(201).json({
      message: `Booking created in ${region} Cluster`,
      bookingId,
      touristId,        // ✅ ADD: Return touristId to frontend
      touristName: name, // ✅ ADD: Return name for confirmation page
      region
    });

  } catch (error) {
    console.error('❌ CRITICAL ERROR in createBooking:', error);
    res.status(500).json({ 
      error: 'Booking failed', 
      message: error.message,
      hint: 'Check backend console for details'
    });
  }
};