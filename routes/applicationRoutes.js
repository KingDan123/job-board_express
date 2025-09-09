const express=require('express');
const router=express.Router();

const {applyJob,updateApplication}=require('../controllers/applicationControllers');

router.post('/apply',applyJob);
router.put('/:id/status',updateApplication);

module.exports=router;