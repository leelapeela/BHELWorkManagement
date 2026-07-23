const Vendor = require('../models/Vendor')
const asyncHandler = require('../utils/asyncHandler')
const AppError = require('../utils/AppError')

// @desc    Get all vendors
// @route   GET /api/vendors
// @access  Private/Admin
exports.getVendors = asyncHandler(async (req, res, next) => {
  const vendors = await Vendor.find()
  res.json({ success: true, count: vendors.length, data: vendors })
})

// @desc    Create new vendor
// @route   POST /api/vendors
// @access  Private/Admin
exports.createVendor = asyncHandler(async (req, res, next) => {
  const vendor = await Vendor.create(req.body)
  res.status(201).json({ success: true, data: vendor })
})

// @desc    Update vendor
// @route   PUT /api/vendors/:id
// @access  Private/Admin
exports.updateVendor = asyncHandler(async (req, res, next) => {
  let vendor = await Vendor.findById(req.params.id)

  if (!vendor) {
    return next(new AppError('Vendor not found', 404))
  }

  vendor = await Vendor.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  })

  res.json({ success: true, data: vendor })
})

// @desc    Delete vendor
// @route   DELETE /api/vendors/:id
// @access  Private/Admin
exports.deleteVendor = asyncHandler(async (req, res, next) => {
  const vendor = await Vendor.findById(req.params.id)

  if (!vendor) {
    return next(new AppError('Vendor not found', 404))
  }

  await vendor.deleteOne()

  res.json({ success: true, data: {} })
})
