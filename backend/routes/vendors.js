const express = require('express')
const router = express.Router()
const {
  getVendors,
  createVendor,
  updateVendor,
  deleteVendor,
} = require('../controllers/vendorController')
const authenticate = require('../middleware/authenticate')
const authorize = require('../middleware/authorize')

router.use(authenticate)

router.get('/', getVendors)
router.post('/', authorize('admin'), createVendor)

router.put('/:id', authorize('admin'), updateVendor)
router.delete('/:id', authorize('admin'), deleteVendor)

module.exports = router
