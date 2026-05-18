const express = require('express');
const router = express.Router();
const {protect, admin} = require('../middleware/auth');
const {getEvents, getEventById, createEvent, updateEvent, deleteEvent} = require('../controllers/eventController');

// Get all events
router.get('/', getEvents);

// Get Event by ID
router.get('/:id', getEventById);

// Create Events (Admin only)
router.post('/', protect, admin, createEvent);

// Update Event (Admin only)
router.put('/:id', protect, admin, updateEvent);

// Delete Event (Admin only)
router.delete('/:id', protect, admin, deleteEvent);

module.exports = router;