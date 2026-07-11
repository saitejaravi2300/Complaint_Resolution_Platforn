const express = require('express');
const router = express.Router();
const {
  getComplaints,
  createComplaint,
  updateComplaintStatus,
  getComplaintStats,
} = require('../controllers/complaintController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getComplaints)
  .post(protect, createComplaint);

router.get('/stats', protect, getComplaintStats);

router.put('/:id/status', protect, admin, updateComplaintStatus);

module.exports = router;
