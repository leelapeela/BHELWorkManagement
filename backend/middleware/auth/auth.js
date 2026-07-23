// Placeholder auth middleware. Implement JWT logic later.
module.exports = (req, res, next) => {
  // attach a placeholder user object for future use
  req.user = null
  next()
}
