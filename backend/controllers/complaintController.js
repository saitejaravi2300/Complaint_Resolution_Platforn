const Complaint = require('../models/Complaint');

// @desc    Get user complaints (or all if admin)
// @route   GET /api/complaints
// @access  Private
const getComplaints = async (req, res) => {
  try {
    let complaints;
    if (req.user.role === 'Admin') {
      complaints = await Complaint.find().populate('user', 'name email');
    } else {
      complaints = await Complaint.find({ user: req.user.id });
    }
    res.status(200).json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Register a new complaint
// @route   POST /api/complaints
// @access  Private
const createComplaint = async (req, res) => {
  try {
    const { title, category, description, urgency } = req.body;

    if (!title || !category || !description) {
      return res.status(400).json({ message: 'Please add title, category and description' });
    }

    const complaint = await Complaint.create({
      user: req.user.id,
      title,
      category,
      description,
      urgency: urgency || 'Medium',
    });

    res.status(201).json(complaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update complaint status (Admin only)
// @route   PUT /api/complaints/:id/status
// @access  Private/Admin
const updateComplaintStatus = async (req, res) => {
  try {
    const { status, remarks } = req.body;

    if (!status) {
      return res.status(400).json({ message: 'Please provide status' });
    }

    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    complaint.status = status;
    if (remarks !== undefined) {
      complaint.remarks = remarks;
    }

    const updatedComplaint = await complaint.save();
    res.status(200).json(updatedComplaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get dashboard metrics/KPI statistics
// @route   GET /api/complaints/stats
// @access  Private
const getComplaintStats = async (req, res) => {
  try {
    let matchQuery = {};
    if (req.user.role !== 'Admin') {
      matchQuery.user = req.user._id;
    }

    const stats = await Complaint.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    // Format metrics dictionary
    const metrics = {
      Total: 0,
      Pending: 0,
      'In-Progress': 0,
      Resolved: 0,
    };

    let total = 0;
    stats.forEach((item) => {
      metrics[item._id] = item.count;
      total += item.count;
    });
    metrics.Total = total;

    res.status(200).json(metrics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getComplaints,
  createComplaint,
  updateComplaintStatus,
  getComplaintStats,
};
