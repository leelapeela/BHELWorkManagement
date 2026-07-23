const express = require('express')
const router = express.Router()
const {
  getNotifications,
  createNotification,
} = require('../controllers/notificationController')
const authenticate = require('../middleware/authenticate')
const authorize = require('../middleware/authorize')

router.use(authenticate)

router.route('/')
  .get(getNotifications)
  .post(authorize('admin'), createNotification)

module.exports = router
