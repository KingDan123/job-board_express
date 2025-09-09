const express=require('express');
const router=express.Router();
const {createJob,
  getJobs,
  getJobById,
  getMyJobs,
  updateJob,
  deleteJob,
  getJobCount}=require('../controllers/jobControllers');
const { protect,company } = require('../middleware/auth');

  router.get('/',getJobs);
  router.post('/:employerId/jobs',createJob);
  router.get('/id/:jobId',getJobById);
  router.get('/myjobs',protect,company,getMyJobs);
  router.put('/update/:jobId',updateJob);
  router.delete('/delete/:jobId',deleteJob);
  router.get('/jobCount',getJobCount);


  module.exports = router;