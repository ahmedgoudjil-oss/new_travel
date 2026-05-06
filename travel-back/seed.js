 const { getNorthDB, getSouthDB, getEastDB } = require('./src/config/db');

async function seed() {
  try {
    console.log("🌱 Seeding distributed databases across 3 independent clusters...");

    // ========================================
    // === NORTH CLUSTER ===
    // ========================================
    const northDB = await getNorthDB();

    await northDB.collection('Trips_North').deleteMany({});
    await northDB.collection('Booking_Info_North').deleteMany({});
    await northDB.collection('Booking_Amount_North').deleteMany({});
    await northDB.collection('Tourist_Basic').deleteMany({});
    await northDB.collection('Tourist_Contact').deleteMany({});
    await northDB.collection('Guides').deleteMany({});
    await northDB.collection('Accommodations').deleteMany({});
    await northDB.collection('CulturalEvents').deleteMany({});

    await northDB.collection('Trips_North').insertMany([
      { tripId: 101, region: "North", title: "Casbah Walk", price: 4500 },
      { tripId: 106, region: "North", title: "Tipaza Tour", price: 3800 }
    ]);

    await northDB.collection('Tourist_Basic').insertMany([
      { touristId: 1, name: "Ahmed North" },
      { touristId: 2, name: "Laila North" }
    ]);

    await northDB.collection('Tourist_Contact').insertMany([
      { touristId: 1, contact: "0550000001" },
      { touristId: 2, contact: "0550000002" }
    ]);

    await northDB.collection('Guides').insertMany([
      { guideId: 301, name: "Guide North 1", region: "North" }
    ]);

    console.log("✅ North done");


    // ========================================
    // === SOUTH CLUSTER ===
    // ========================================
    const southDB = await getSouthDB();

    await southDB.collection('Trips_South').deleteMany({});
    await southDB.collection('Booking_Info_South').deleteMany({});
    await southDB.collection('Booking_Amount_South').deleteMany({});
    await southDB.collection('Tourist_Basic').deleteMany({});
    await southDB.collection('Tourist_Contact').deleteMany({});
    await southDB.collection('Guides').deleteMany({});
    await southDB.collection('Accommodations').deleteMany({});
    await southDB.collection('CulturalEvents').deleteMany({});

    await southDB.collection('Trips_South').insertMany([
      { tripId: 102, region: "South", title: "Sahara Expedition", price: 15000 },
      { tripId: 105, region: "South", title: "Djanet Tour", price: 18000 }
    ]);

    // 🔥 DIFFERENT tourists (NOT copied)
    await southDB.collection('Tourist_Basic').insertMany([
      { touristId: 3, name: "Moussa South" },
      { touristId: 4, name: "Fatima South" }
    ]);

    await southDB.collection('Tourist_Contact').insertMany([
      { touristId: 3, contact: "0660000003" },
      { touristId: 4, contact: "0660000004" }
    ]);

    await southDB.collection('Guides').insertMany([
      { guideId: 302, name: "Guide South 1", region: "South" }
    ]);

    console.log("✅ South done");


    // ========================================
    // === EAST CLUSTER ===
    // ========================================
    const eastDB = await getEastDB();

    await eastDB.collection('Trips_East').deleteMany({});
    await eastDB.collection('Booking_Info_East').deleteMany({});
    await eastDB.collection('Booking_Amount_East').deleteMany({});
    await eastDB.collection('Tourist_Basic').deleteMany({});
    await eastDB.collection('Tourist_Contact').deleteMany({});
    await eastDB.collection('Guides').deleteMany({});
    await eastDB.collection('Accommodations').deleteMany({});
    await eastDB.collection('CulturalEvents').deleteMany({});

    await eastDB.collection('Trips_East').insertMany([
      { tripId: 103, region: "East", title: "Timgad Visit", price: 4200 },
      { tripId: 104, region: "East", title: "Constantine Tour", price: 5800 }
    ]);

    // 🔥 DIFFERENT tourists
    await eastDB.collection('Tourist_Basic').insertMany([
      { touristId: 5, name: "Karim East" },
      { touristId: 6, name: "Nadia East" }
    ]);

    await eastDB.collection('Tourist_Contact').insertMany([
 { touristId: 5, contact: "0770000005" },
      { touristId: 6, contact: "0770000006" }
    ]);

    await eastDB.collection('Guides').insertMany([
      { guideId: 303, name: "Guide East 1", region: "East" }
    ]);

    console.log("✅ East done");


    console.log("\n🎉 Fully distributed system ready (no central node)");
    process.exit();

  } catch (e) {
    console.error("❌ Error:", e);
    process.exit(1);
  }
}

seed();