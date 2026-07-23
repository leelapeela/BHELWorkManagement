const mongoose = require('mongoose')

const workRecordSchema = new mongoose.Schema(
  {
    recordId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    employeeId: {
      type: String,
      required: true,
      trim: true,
    },
    employeeName: {
      type: String,
      required: true,
      trim: true,
    },
    date: {
      type: Date,
      required: true,
    },
    department: {
      type: String,
      required: true,
      trim: true,
    },
    vendor: {
      type: String,
      required: true,
      trim: true,
    },
    order: {
      type: String,
      trim: true,
    },
    item: {
      type: String,
      trim: true,
    },
    // Additional fields from frontend form
    shift: {
      type: String,
      trim: true,
    },
    pgma: {
      type: String,
      trim: true,
    },
    weldType: {
      type: String,
      trim: true,
    },
    thickness: {
      type: String,
      trim: true,
    },
    filletSize: {
      type: String,
      trim: true,
    },
    weldLength: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ['Submitted', 'Pending', 'Approved', 'Rejected', 'Completed', 'In Progress'],
      default: 'Submitted',
    },
    approvalStatus: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending',
    },
    notes: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
)

module.exports = mongoose.model('WorkRecord', workRecordSchema)
