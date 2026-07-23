const jwt = require('jsonwebtoken')
const User = require('../models/User')
const asyncHandler = require('../utils/asyncHandler')
const AppError = require('../utils/AppError')

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  })
}

exports.login = asyncHandler(async (req, res, next) => {
  const { id, password } = req.body

  if (!id || !password) {
    return next(new AppError('Employee ID and password are required', 400))
  }

  const user = await User.findOne({ employeeId: id }).select('+password')

  if (!user || !(await user.matchPassword(password))) {
    return next(new AppError('Invalid credentials', 401))
  }

  const token = generateToken(user._id)

  res.json({
    success: true,
    data: user.toJSON(),
    token,
  })
})

exports.register = asyncHandler(async (req, res, next) => {
  const { employeeId, name, email, password, department, role } = req.body

  if (!employeeId || !name || !email || !password) {
    return next(new AppError('Employee ID, name, email, and password are required', 400))
  }

  const existingUser = await User.findOne({
    $or: [{ employeeId }, { email }],
  })

  if (existingUser) {
    return next(new AppError('User already exists', 409))
  }

  const user = await User.create({
    employeeId,
    name,
    email,
    password,
    department,
    role,
  })

  const token = generateToken(user._id)

  res.status(201).json({
    success: true,
    data: user.toJSON(),
    token,
  })
})

exports.getMe = asyncHandler(async (req, res, next) => {
  if (!req.user) {
    return next(new AppError('Not authorized', 401))
  }

  res.json({ success: true, data: req.user })
})

// @desc    Change password
// @route   PUT /api/auth/change-password
// @access  Private
exports.changePassword = asyncHandler(async (req, res, next) => {
  const { currentPassword, newPassword } = req.body

  if (!currentPassword || !newPassword) {
    return next(new AppError('Please provide both current and new passwords', 400))
  }

  const user = await User.findById(req.user.id).select('+password')

  if (!user || !(await user.matchPassword(currentPassword))) {
    return next(new AppError('Incorrect current password', 401))
  }

  user.password = newPassword
  await user.save() // triggers pre-save hook to hash password

  res.json({ success: true, message: 'Password updated successfully' })
})
