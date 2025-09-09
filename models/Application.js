const mongoose=require('mongoose');

const applicationSchema=new mongoose.Schema({
    job:{type:mongoose.Schema.Types.ObjectId,ref:'Job',required:true},
    candidate:{type:mongoose.Schema.Types.ObjectId,ref:'Candidate',required:true},
    status:{
        type:String,
        enum:['Pending','In Review','Interview Scheduled','Accepted','Rejected'],
        default:'Pending',required:true
    },
    appliedAt:{type:Date,default:Date.now},
    resume:{type:mongoose.Schema.Types.ObjectId,ref:'Resume'}

})

const application=mongoose.model('Application',applicationSchema);
module.exports=application;