const jwt = require('jsonwebtoken')
const User = require('../models/User')
const AppError = require('../utils/AppError')
const asyncHandler = require('../utils/asyncHandler')

const authenticate = asyncHandler(async (req, res, next) => {
  let token = null

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1]
  } else if (req.cookies && req.cookies.token) {
    token = req.cookies.token
  }

  if (!token) {
    return next(new AppError('Not authorized, no token provided', 401))
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(decoded.id).select('-password')

    if (!user) {
      return next(new AppError('Not authorized, token invalid', 401))
    }

    req.user = user
    next()
  } catch (err) {
    return next(new AppError('Not authorized, token invalid', 401))
  }
})

module.exports = authenticate
