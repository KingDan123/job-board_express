const mongoose=require('mongoose');
const Candidate = require('./Candidate');
const { schema } = require('./Employer');

const resumeSchema=new mongoose.Schema({
    candidate:{type:mongoose.Schema.Types.ObjectId,ref:'Candidate',required:true},
    documentFile:{
        path:{type:String},
        filename:{type:String},
        fileType:{type:String}
    },
    content: {
        personalInfo: {
            name: { type: String },
            email: { type: String },
            phone: { type: String }
        },
        summary: { type: String },
        experience: [{
            title: { type: String },
            company: { type: String },
            startDate: { type: Date },
            endDate: { type: Date },
            description: { type: String }
        }],
        education: [{
            degree: { type: String },
            university: { type: String },
            graduationDate: { type: Date }
        }],
        skills: [{ type: String }]
    },
    // A flag to quickly determine the resume type
    isUploadedFile:{type:Boolean,default:false},

    createdAt:{type:Date,default:Date.now},
    lastUpdated:{type:Date,default:Date.now}
});

// A mongoose pre-save hook to ensure only one of documentFile or content is populated.
resumeSchema.pre('save', function(next) {
    if ((this.documentFile && this.content) || (!this.documentFile && !this.content)) {
        return next(new Error('A resume must have either an uploaded file or structured content, but not both.'));
    }
    next();
});

const Resume = mongoose.model('Resume', resumeSchema);

module.exports = Resume;