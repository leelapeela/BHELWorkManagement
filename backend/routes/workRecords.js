const express = require('express')
const router = express.Router()
const {
  getWorkRecords,
  createWorkRecord,
  getWorkRecord,
  updateWorkRecord,
  deleteWorkRecord,
  approveRecord,
  rejectRecord,
} = require('../controllers/workRecordController')
const authenticate = require('../middleware/authenticate')
const authorize = require('../middleware/authorize')

router.use(authenticate)
router.get('/', getWorkRecords)
router.post('/', authorize('user', 'admin'), createWorkRecord)
router.get('/:id', getWorkRecord)
router.put('/:id/approve', authorize('admin'), approveRecord)
router.put('/:id/reject', authorize('admin'), rejectRecord)
router.put('/:id', authorize('user', 'admin'), updateWorkRecord)
router.delete('/:id', authorize('admin'), deleteWorkRecord)

module.exports = router
