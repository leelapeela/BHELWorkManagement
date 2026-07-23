const Notification = require('../models/Notification')
const asyncHandler = require('../utils/asyncHandler')
const AppError = require('../utils/AppError')

// @desc    Get notifications
// @route   GET /api/notifications
// @access  Private
exports.getNotifications = asyncHandler(async (req, res, next) => {
  // If user is admin, they might want all notifications, but let's just return what they are authorized to see
  const query = req.user.role === 'admin' 
    ? {} 
    : { userRole: { $in: ['user', 'all'] } }

  const notifications = await Notification.find(query).sort({ createdAt: -1 })
  res.json({ success: true, count: notifications.length, data: notifications })
})

// @desc    Create new notification
// @route   POST /api/notifications
// @access  Private/Admin
exports.createNotification = asyncHandler(async (req, res, next) => {
  const notification = await Notification.create(req.body)
  res.status(201).json({ success: true, data: notification })
})
