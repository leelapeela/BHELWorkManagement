const mongoose = require('mongoose')

const connectDB = async (uri) => {
  if (!uri) {
    console.error('✗ MongoDB Connection Failed: MONGODB_URI is not defined')
    process.exit(1)
  }

  try {
    const conn = await mongoose.connect(uri)
    console.log(`✓ MongoDB Connected: ${conn.connection.host}`)
  } catch (error) {
    console.error('✗ MongoDB Connection Failed:')
    console.error(error)
    process.exit(1)
  }
}

const shutdown = async () => {
  try {
    await mongoose.disconnect()
  } catch (err) {
    // ignore
  }
}

process.on('SIGINT', async () => {
  await shutdown()
  process.exit(0)
})

process.on('SIGTERM', async () => {
  await shutdown()
  process.exit(0)
})

module.exports = { connectDB }
