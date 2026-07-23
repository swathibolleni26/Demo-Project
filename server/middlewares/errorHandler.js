export function errorHandler(error, _req, res, _next) {
  const status = error.statusCode || (error.name === 'ValidationError' ? 400 : error.code === 11000 ? 409 : 500)
  const message = status >= 500 ? 'Internal server error' : error.message
  if (status >= 500) console.error(error)
  res.status(status).json({ success: false, error: { message, ...(error.details ? { details: error.details } : {}) } })
}
