const express=require('express');
const router=express.Router();
const{candidateRegister,applyJob,getMyApplication}=require('../controllers/candidateController');
const { protect, admin } = require('../middleware/auth');
const upload = require("../middleware/multerMiddleware");


router.post('/candidates',protect, upload.single("resume"),candidateRegister);
router.post('/jobs/:id/apply',protect,applyJob);
router.get('/applications/:candidateId',getMyApplication);


module.exports=router;