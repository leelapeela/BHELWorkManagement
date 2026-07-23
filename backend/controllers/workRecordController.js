const WorkRecord = require('../models/WorkRecord')
const asyncHandler = require('../utils/asyncHandler')
const AppError = require('../utils/AppError')

exports.getWorkRecords = asyncHandler(async (req, res) => {
  const { department, vendor, status, approvalStatus, employeeId, from, to } = req.query
  const filter = {}

  // If user role, restrict to their own records
  if (req.user && req.user.role === 'user') {
    filter.employeeId = req.user.employeeId
  } else if (employeeId) {
    filter.employeeId = employeeId
  }

  if (department && department !== 'All') {
    filter.department = department
  }

  if (vendor && vendor !== 'All') {
    filter.vendor = vendor
  }

  if (status && status !== 'All') {
    filter.status = status
  }
  
  if (approvalStatus && approvalStatus !== 'All') {
    filter.approvalStatus = approvalStatus
  }

  if (from || to) {
    filter.date = {}
    if (from) filter.date.$gte = new Date(from)
    if (to) filter.date.$lte = new Date(to)
  }

  const records = await WorkRecord.find(filter).sort({ date: -1 })
  res.json({ success: true, data: records })
})

exports.createWorkRecord = asyncHandler(async (req, res, next) => {
  const {
    recordId,
    employeeId,
    employeeName,
    date,
    department,
    vendor,
    order,
    item,
    status,
    notes,
    // optional additional fields from frontend
    shift,
    pgma,
    weldType,
    thickness,
    filletSize,
    weldLength,
  } = req.body

  if (!recordId || !employeeId || !employeeName || !date || !department || !vendor) {
    return next(new AppError('Record ID, employee, date, department and vendor are required', 400))
  }

  const existing = await WorkRecord.findOne({ recordId })

  if (existing) {
    return next(new AppError('Work record already exists', 409))
  }

  const record = await WorkRecord.create({
    recordId,
    employeeId,
    employeeName,
    date,
    department,
    vendor,
    order,
    item,
    status,
    notes,
    shift,
    pgma,
    weldType,
    thickness,
    filletSize,
    weldLength,
  })

  res.status(201).json({ success: true, data: record })
})

exports.getWorkRecord = asyncHandler(async (req, res, next) => {
  const record = await WorkRecord.findById(req.params.id)

  if (!record) {
    return next(new AppError('Work record not found', 404))
  }

  res.json({ success: true, data: record })
})

exports.updateWorkRecord = asyncHandler(async (req, res, next) => {
  const record = await WorkRecord.findById(req.params.id)

  if (!record) {
    return next(new AppError('Work record not found', 404))
  }

  const fields = [
    'employeeId', 'employeeName', 'date', 'department', 'vendor', 'order',
    'item', 'status', 'approvalStatus', 'notes', 'shift', 'pgma', 'weldType',
    'thickness', 'filletSize', 'weldLength',
  ]
  fields.forEach((field) => {
    if (req.body[field] !== undefined) {
      record[field] = req.body[field]
    }
  })

  await record.save()

  res.json({ success: true, data: record })
})

exports.deleteWorkRecord = asyncHandler(async (req, res, next) => {
  const record = await WorkRecord.findById(req.params.id)

  if (!record) {
    return next(new AppError('Work record not found', 404))
  }

  await record.deleteOne()

  res.json({ success: true, message: 'Work record removed' })
})

// @desc    Approve a work record
// @route   PUT /api/work-records/:id/approve
// @access  Private/Admin
exports.approveRecord = asyncHandler(async (req, res, next) => {
  const record = await WorkRecord.findById(req.params.id)

  if (!record) {
    return next(new AppError('Work record not found', 404))
  }

  record.approvalStatus = 'Approved'
  await record.save()

  res.json({ success: true, data: record })
})

// @desc    Reject a work record
// @route   PUT /api/work-records/:id/reject
// @access  Private/Admin
exports.rejectRecord = asyncHandler(async (req, res, next) => {
  const record = await WorkRecord.findById(req.params.id)

  if (!record) {
    return next(new AppError('Work record not found', 404))
  }

  record.approvalStatus = 'Rejected'
  await record.save()

  res.json({ success: true, data: record })
})
