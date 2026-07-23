console.log('server.js: module load start')
require('dotenv').config()
console.log('server.js: dotenv loaded')
const dns = require('dns')

dns.setServers(['8.8.8.8', '8.8.4.4'])
console.log('server.js: dns servers set', dns.getServers())
const express = require('express')
const cookieParser = require('cookie-parser')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')
const { connectDB } = require('./config/db')
const apiLimiter = require('./middleware/rateLimiter')
const notFound = require('./middleware/notFound')
const errorHandler = require('./middleware/errorHandler')

const healthRoute = require('./routes/health')
const authRoute = require('./routes/auth')
const userRoute = require('./routes/users')
const workRecordRoute = require('./routes/workRecords')
const departmentRoute = require('./routes/departments')
const vendorRoute = require('./routes/vendors')
const notificationRoute = require('./routes/notifications')

const app = express()

// Basic middleware
app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(cookieParser())
app.use(apiLimiter)

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'))
}

// Routes
app.get('/', (req, res) => {
  res.json({ success: true, message: 'BHEL HPVP Backend Running' })
})

app.use('/api/health', healthRoute)
app.use('/api/auth', authRoute)
app.use('/api/users', userRoute)
app.use('/api/work-records', workRecordRoute)
app.use('/api/departments', departmentRoute)
app.use('/api/vendors', vendorRoute)
app.use('/api/notifications', notificationRoute)

// 404 + Error handlers
app.use(notFound)
app.use(errorHandler)

const PORT = process.env.PORT || 5000

;(async () => {
  try {
    console.log('server: starting initialization')
    console.log('server: NODE_ENV=', process.env.NODE_ENV)
    console.log('server: PORT=', PORT)

    await connectDB(process.env.MONGODB_URI)

    console.log('server: ready to listen, calling app.listen')
    app.listen(PORT, () => {
      console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`)
    })
  } catch (err) {
    console.error('server: initialization error', err)
    process.exit(1)
  }
})()

console.log('server.js: after IIFE')

process.on('uncaughtException', (err) => {
  console.error('UNCAUGHT EXCEPTION', err)
})

process.on('unhandledRejection', (reason, promise) => {
  console.error('UNHANDLED REJECTION at:', promise, 'reason:', reason)
})

process.on('exit', (code) => {
  console.log('process exiting with code', code)
})
