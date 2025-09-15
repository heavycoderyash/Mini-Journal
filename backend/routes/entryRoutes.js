const express = require('express');
const router = express.Router();
const { getEntries, createEntry, updateEntry, deleteEntry } = require('../controllers/entryController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getEntries).post(protect, createEntry);
router.route('/:id').patch(protect, updateEntry).delete(protect, deleteEntry);

module.exports = router;