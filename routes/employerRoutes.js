const express = require('express');
const router = express.Router();
const {
  registerEmployer,
  getEmployerProfile,
  updateEmployerProfile,
  postJob,
  getEmployerJobs,
  updateJob,
  deleteJob
} = require('../controllers/employerControllers');
const protect = require('../middleware/auth'); 

// Public Routes
router.route('/register').post(registerEmployer);
router.route('/profile/:userId').get(getEmployerProfile);
router.route('/:employerId/jobs').get(getEmployerJobs);
router.route('/profile/:id').put(updateEmployerProfile);
router.route('/:employerId/jobs').post(postJob);
router.route('/jobs/:jobId').put(updateJob);
router.route('/jobs/:jobId').delete(deleteJob);

module.exports = router;