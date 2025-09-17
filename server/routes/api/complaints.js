const express = require('express');
const Complaint = require('../../models/Complaint');
const Counter = require('../../models/Counter');
const User = require('../../models/User');
const authMiddleware = require('../../middleware/authMiddleware');
const { sendEmail } = require('../../utils/emailStub');

const router = express.Router();

// Generate ticket number
const generateTicketNumber = async () => {
  const year = new Date().getFullYear();
  const seq = await Counter.getNextSequence('complaint');
  return `CMP${year}${seq.toString().padStart(6, '0')}`;
};

// POST / - Create new complaint (Students and Faculty)
router.post('/', authMiddleware, async (req, res) => {
  try {
    // Check if user is student or faculty
    if (req.user.role !== 'student' && req.user.role !== 'faculty') {
      return res.status(403).json({
        success: false,
        msg: 'Only students and faculty can create complaints',
      });
    }

    const { title, description, department, priority, attachments } = req.body;

    // Validate required fields
    if (!title || !description || !department) {
      return res.status(400).json({
        success: false,
        msg: 'Title, description, and department are required',
      });
    }

    // Generate ticket number
    const ticketNumber = await generateTicketNumber();

    // Create complaint
    const complaint = new Complaint({
      ticketNumber,
      title,
      description,
      department,
      priority: priority || 'Medium',
      attachments: attachments || [],
      user: req.user.id,
    });

    await complaint.save();

    // Populate user data
    await complaint.populate('user', 'name email');

    res.status(201).json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    console.error('Error creating complaint:', error);
    res.status(500).json({
      success: false,
      msg: 'Server error',
    });
  }
});

// GET / - Get complaints (Admin: all, Student/Faculty: own)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { department, status, search, page = 1, limit = 10 } = req.query;
    const query = {};

    // Role-based filtering
    if (req.user.role === 'student' || req.user.role === 'faculty') {
      query.user = req.user.id;
    }

    // Apply filters
    if (department) query.department = department;
    if (status) query.status = status;

    // Search functionality
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { ticketNumber: { $regex: search, $options: 'i' } },
      ];
    }

    // Pagination
    const skip = (page - 1) * limit;

    const complaints = await Complaint.find(query)
      .populate('user', 'name email role')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Complaint.countDocuments(query);

    res.json({
      success: true,
      data: complaints,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching complaints:', error);
    res.status(500).json({
      success: false,
      msg: 'Server error',
    });
  }
});

// GET /:id - Get single complaint
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id).populate('user', 'name email role');

    if (!complaint) {
      return res.status(404).json({
        success: false,
        msg: 'Complaint not found',
      });
    }

    // Check permissions
    if ((req.user.role === 'student' || req.user.role === 'faculty') && complaint.user._id.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        msg: 'Access denied',
      });
    }

    res.json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    console.error('Error fetching complaint:', error);
    res.status(500).json({
      success: false,
      msg: 'Server error',
    });
  }
});

// PUT /:id - Update complaint
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        msg: 'Complaint not found',
      });
    }

    const { description, status, priority, rating, feedback } = req.body;
    let updatedFields = {};

    if (req.user.role === 'student' || req.user.role === 'faculty') {
      // Students and faculty can only update description if status is Pending
      if (complaint.status !== 'Pending') {
        return res.status(403).json({
          success: false,
          msg: 'Cannot update complaint that is not pending',
        });
      }

      if (description) {
        updatedFields.description = description;
      }

      // Students can add rating and feedback if status is Resolved
      if (complaint.status === 'Resolved') {
        if (rating) updatedFields.rating = rating;
        if (feedback) updatedFields.feedback = feedback;
      }
    } else if (req.user.role === 'admin') {
      // Admins can update status and priority
      if (status) updatedFields.status = status;
      if (priority) updatedFields.priority = priority;
      if (description) updatedFields.description = description;
    } else {
      return res.status(403).json({
        success: false,
        msg: 'Access denied',
      });
    }

    // Update complaint
    const updatedComplaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      updatedFields,
      { new: true }
    ).populate('user', 'name email role');

    // Send email notification if status changed to Resolved
    if (updatedFields.status === 'Resolved' && complaint.status !== 'Resolved') {
      const user = await User.findById(complaint.user);
      if (user) {
        await sendEmail(
          user.email,
          `Complaint ${complaint.ticketNumber} Resolved`,
          `
          <h2>Your complaint has been resolved!</h2>
          <p><strong>Ticket:</strong> ${complaint.ticketNumber}</p>
          <p><strong>Title:</strong> ${complaint.title}</p>
          <p><strong>Status:</strong> Resolved</p>
          <p>Please rate your experience and provide feedback if you'd like.</p>
          `
        );
      }
    }

    res.json({
      success: true,
      data: updatedComplaint,
    });
  } catch (error) {
    console.error('Error updating complaint:', error);
    res.status(500).json({
      success: false,
      msg: 'Server error',
    });
  }
});

// DELETE /:id - Delete complaint (Admin only)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        msg: 'Only admins can delete complaints',
      });
    }

    const complaint = await Complaint.findByIdAndDelete(req.params.id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        msg: 'Complaint not found',
      });
    }

    res.json({
      success: true,
      msg: 'Complaint deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting complaint:', error);
    res.status(500).json({
      success: false,
      msg: 'Server error',
    });
  }
});

// GET /stats - Get admin statistics (Admin only)
router.get('/stats', authMiddleware, async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        msg: 'Only admins can access statistics',
      });
    }

    // Get all complaints for statistics
    const complaints = await Complaint.find({}).populate('user', 'name email role');

    // Basic statistics
    const totalTickets = complaints.length;
    const pending = complaints.filter(c => c.status === 'Pending').length;
    const inProgress = complaints.filter(c => c.status === 'In-Progress').length;
    const resolved = complaints.filter(c => c.status === 'Resolved').length;

    // Calculate average resolution time
    const resolvedComplaints = complaints.filter(c => c.status === 'Resolved' && c.updatedAt);
    const avgResolutionTime = resolvedComplaints.length > 0
      ? Math.floor(
          resolvedComplaints.reduce((acc, c) => {
            const created = new Date(c.createdAt);
            const resolved = new Date(c.updatedAt);
            return acc + (resolved - created);
          }, 0) / resolvedComplaints.length / (1000 * 60 * 60 * 24)
        )
      : 0;

    // Department breakdown
    const departmentStats = {};
    complaints.forEach(c => {
      departmentStats[c.department] = (departmentStats[c.department] || 0) + 1;
    });

    const byDepartment = Object.entries(departmentStats).map(([department, count]) => ({
      department,
      count,
    }));

    // Priority breakdown
    const priorityStats = {};
    complaints.forEach(c => {
      priorityStats[c.priority] = (priorityStats[c.priority] || 0) + 1;
    });

    const byPriority = Object.entries(priorityStats).map(([priority, count]) => ({
      priority,
      count,
    }));

    // Status breakdown with better structure
    const byStatus = [
      { status: 'Pending', count: pending },
      { status: 'In-Progress', count: inProgress },
      { status: 'Resolved', count: resolved },
    ];

    res.json({
      success: true,
      stats: {
        totalTickets,
        pending,
        inProgress,
        resolved,
        avgResolutionTime,
        byDepartment,
        byPriority,
        byStatus,
      },
    });
  } catch (error) {
    console.error('Error fetching statistics:', error);
    res.status(500).json({
      success: false,
      msg: 'Server error',
    });
  }
});

module.exports = router;
