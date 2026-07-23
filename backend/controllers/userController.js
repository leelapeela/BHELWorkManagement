const User = require('../models/User')
const asyncHandler = require('../utils/asyncHandler')
const AppError = require('../utils/AppError')

exports.getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select('-password')
  res.json({ success: true, data: users })
})

exports.getUser = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id).select('-password')

  if (!user) {
    return next(new AppError('User not found', 404))
  }

  res.json({ success: true, data: user })
})

exports.updateUser = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id)

  if (!user) {
    return next(new AppError('User not found', 404))
  }

  const fields = ['name', 'email', 'department', 'role', 'status']
  fields.forEach((field) => {
    if (req.body[field] !== undefined) {
      user[field] = req.body[field]
    }
  })

  if (req.body.password) {
    user.password = req.body.password
  }

  await user.save()

  res.json({ success: true, data: user.toJSON() })
})

exports.deleteUser = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id)

  if (!user) {
    return next(new AppError('User not found', 404))
  }

  await user.remove()

  res.json({ success: true, message: 'User removed' })
})
