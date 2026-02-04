const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const optionalAuth = require('../middleware/optionalAuthMiddleware');
const { applyForJob, getMyApplications, getApplicationsByEmployer, updateApplicationStatus } = require('../controllers/applicationController');

router.post('/:jobId', optionalAuth, applyForJob);
router.get('/my-applications', auth, getMyApplications);
router.get('/employer', auth, getApplicationsByEmployer);
router.put('/:id/status', auth, updateApplicationStatus);

module.exports = router;
