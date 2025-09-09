const mongoose=require('mongoose');
const { validate } = require('./Employer');
const { application } = require('express');

const candidateSchema=new mongoose.Schema({
    fullname:{type:String,required:true},
    user: {type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', required: true },
    resume:[{type:mongoose.Schema.Types.ObjectId,ref:'Resume'}],
    skills:{type:[String],default:[]},
    applications:[{type: mongoose.Schema.Types.ObjectId,ref:'Application'}]
});

module.exports=mongoose.model('Candidate',candidateSchema);