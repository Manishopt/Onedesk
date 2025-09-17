const express = require('express');
const Notification = require('../../models/Notification');
const authMiddleware = require('../../middleware/authMiddleware');

const router = express.Router();

// GET / - Get all notifications for the logged-in user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;

    const notifications = await Notification.find({
      user: req.user.id,
    })
      .populate('ticket', 'ticketNumber title')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .lean();

    const total = await Notification.countDocuments({
      user: req.user.id,
    });

    const unreadCount = await Notification.countDocuments({
      user: req.user.id,
      isRead: false,
    });

    res.json({
      success: true,
      notifications,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
      unreadCount,
    });
  } catch (error) {
    console.error('Error fetching notifications:', error);
    res.status(500).json({
      success: false,
      msg: 'Server error',
    });
  }
});

// PUT /:id/read - Mark notification as read
router.put('/:id/read', authMiddleware, async (req, res) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );

    if (!notification) {
      return res.status(404).json({
        success: false,
        msg: 'Notification not found',
      });
    }

    // Check if notification belongs to user
    if (notification.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        msg: 'Access denied',
      });
    }

    res.json({
      success: true,
      notification,
      msg: 'Notification marked as read',
    });
  } catch (error) {
    console.error('Error marking notification as read:', error);
    res.status(500).json({
      success: false,
      msg: 'Server error',
    });
  }
});

// PUT /read-all - Mark all notifications as read
router.put('/read-all', authMiddleware, async (req, res) => {
  try {
    const result = await Notification.updateMany(
      {
        user: req.user.id,
        isRead: false,
      },
      { isRead: true }
    );

    res.json({
      success: true,
      updatedCount: result.modifiedCount,
      msg: `${result.modifiedCount} notifications marked as read`,
    });
  } catch (error) {
    console.error('Error marking all notifications as read:', error);
    res.status(500).json({
      success: false,
      msg: 'Server error',
    });
  }
});

// POST /create - Create a new notification (internal use)
router.post('/create', authMiddleware, async (req, res) => {
  try {
    const { title, message, type, ticketId } = req.body;

    const notification = new Notification({
      user: req.user.id,
      ticket: ticketId,
      title,
      message,
      type: type || 'status_update',
    });

    await notification.save();

    res.json({
      success: true,
      notification,
    });
  } catch (error) {
    console.error('Error creating notification:', error);
    res.status(500).json({
      success: false,
      msg: 'Server error',
    });
  }
});

module.exports = router;
