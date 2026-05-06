const express = require('express');
const router = express.Router();
const tripCtrl = require('../controllers/tripController');
const bookingCtrl = require('../controllers/bookingController');
const itineraryCtrl = require('../controllers/itineraryController');

// Trips (Horizontal Fragmentation + Global View)
router.get('/trips', tripCtrl.getAllTrips);
router.get('/trips/:id', tripCtrl.getTripById);

// Bookings (Mixed Fragmentation)
router.post('/bookings', bookingCtrl.createBooking);

// Distributed Itinerary (PL/SQL Procedure Simulation)
router.get('/itinerary/:touristId', itineraryCtrl.generateItinerary);

module.exports = router;