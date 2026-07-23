const Department = require('../models/Department')
const asyncHandler = require('../utils/asyncHandler')
const AppError = require('../utils/AppError')

// @desc    Get all departments
// @route   GET /api/departments
// @access  Private/Admin
exports.getDepartments = asyncHandler(async (req, res, next) => {
  const departments = await Department.find()
  res.json({ success: true, count: departments.length, data: departments })
})

// @desc    Create new department
// @route   POST /api/departments
// @access  Private/Admin
exports.createDepartment = asyncHandler(async (req, res, next) => {
  const department = await Department.create(req.body)
  res.status(201).json({ success: true, data: department })
})

// @desc    Update department
// @route   PUT /api/departments/:id
// @access  Private/Admin
exports.updateDepartment = asyncHandler(async (req, res, next) => {
  let department = await Department.findById(req.params.id)

  if (!department) {
    return next(new AppError('Department not found', 404))
  }

  department = await Department.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  })

  res.json({ success: true, data: department })
})

// @desc    Delete department
// @route   DELETE /api/departments/:id
// @access  Private/Admin
exports.deleteDepartment = asyncHandler(async (req, res, next) => {
  const department = await Department.findById(req.params.id)

  if (!department) {
    return next(new AppError('Department not found', 404))
  }

  await department.deleteOne()

  res.json({ success: true, data: {} })
})
