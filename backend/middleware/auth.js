// Placeholder auth middleware for future JWT implementation.
module.exports = (req, res, next) => {
  req.user = null
  next()
}
