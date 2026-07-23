require('dotenv').config()
const dns = require('dns')
const mongoose = require('mongoose')
const { connectDB } = require('./config/db')
const User = require('./models/User')

// Development-only: ensure Node uses a public resolver for SRV lookups
try {
  dns.setServers(['8.8.8.8', '8.8.4.4'])
  console.log('seed: dns servers set', dns.getServers())
} catch (err) {
  // ignore if setServers is unavailable
}

const usersToCreate = [
  {
    employeeId: 'EMP001',
    name: 'Test Employee',
    email: 'employee@bhelhpvp.com',
    password: 'Employee@123',
    role: 'user',
  },
  {
    employeeId: 'ADM001',
    name: 'System Administrator',
    email: 'admin@bhelhpvp.com',
    password: 'Admin@123',
    role: 'admin',
  },
]

;(async () => {
  try {
    const uri = process.env.MONGODB_URI
    if (!uri) {
      console.error('MONGODB_URI is not defined in .env')
      process.exit(1)
    }

    // Reuse the existing connection helper
    await connectDB(uri)

    for (const u of usersToCreate) {
      const existing = await User.findOne({ $or: [{ employeeId: u.employeeId }, { email: u.email }] })
      if (existing) {
        console.log(`Skipping creation: account exists for ${existing.employeeId} (${existing.email})`)
        continue
      }

      // Create user - password will be hashed by model pre-save hook
      const created = await User.create(u)
      console.log(`Created user: ${created.employeeId} (${created.role})`)
    }
  } catch (err) {
    console.error('Seed error:', err.message)
    process.exitCode = 1
  } finally {
    try {
      await mongoose.disconnect()
    } catch (_) {}
    process.exit()
  }
})()
