const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { getJobs, createJob, deleteJob, updateJob } = require('../controllers/jobController');

router.get('/', getJobs);
router.post('/', auth, createJob);
router.put('/:id', auth, updateJob);
router.delete('/:id', auth, deleteJob);

module.exports = router;
