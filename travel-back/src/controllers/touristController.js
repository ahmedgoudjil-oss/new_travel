const { getDB } = require('../config/db');

// GET tourist profile (reconstructs vertically fragmented data)
exports.getTouristProfile = async (req, res) => {
  try {
    const db = getDB();
    const touristId = parseInt(req.params.id);

    // Reconstruct from vertical fragments
    const basic = await db.collection('Tourist_Basic').findOne({ touristId });
    const contact = await db.collection('Tourist_Contact').findOne({ touristId });

    if (!basic) {
      return res.status(404).json({ message: "Tourist not found" });
    }

    // Merge vertical fragments
    const profile = { ...basic, ...contact };
    res.json(profile);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};