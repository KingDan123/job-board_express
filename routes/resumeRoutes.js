const express=require('express');
const router=express.Router();
const{uploadResume}=require('../controllers/resumeControllers');

router.post('/api/resumes',uploadResume);

module.exports=router;