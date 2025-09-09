const mongoose =require('mongoose');
const bcrypt=require('bcryptjs');
const { validate, schema } = require('./Job');

const EmployerSchema=new mongoose.Schema({
   companyName:{type:String,required:true,unique:true},
   user: { type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', required: true },
   industry:{type:String},
   website:{type:String},
   description:{type:String},
   jobPosted:[{type:mongoose.Schema.Types.ObjectId,ref:'Job'}]
});


module.exports=mongoose.model('Employer',EmployerSchema);