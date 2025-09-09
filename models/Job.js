const mongoose=require('mongoose');
const Employer=require('./Employer');

const jobSchema=new mongoose.Schema({
    title:{type:String,required:true},
    company:{type:mongoose.Schema.Types.ObjectId,
        ref:'Employer',required:true},
    location:{type:String},
    salary: {min:Number,max:Number},
    description:{type:String,required:true},
    jobType:{type:String},
    requirement:[{type:String,default:[]}],
});

const Job = mongoose.model('Job', jobSchema);

module.exports = Job;