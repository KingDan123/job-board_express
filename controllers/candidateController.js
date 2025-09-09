const Candidate = require("../models/Candidate");
const User=require('../models/User');
const Job=require('../models/Job');
const Application=require('../models/Application');
const Resume=require('../models/Resume');
// Register a new candidate
const candidateRegister=async (req, res) => {
    const { fullname, skills } = req.body;
    const userId = req.user;

   if (!fullname) {
        return res.status(400).json({ message: 'Full name are required.' });
    }
     if (!req.file) {
    return res.status(400).json({ message: "Resume file is required." });
  }
try {
        let user = await User.findById({_id:req.user._id});
        if (!user) {
            return res.status(400).json({ message: 'User with this not exists.' });
        }

        const existingCandidate = await Candidate.findOne({ user: userId });
        if (existingCandidate) {
            return res.status(409).json({ message: 'A candidate profile already exists for this user.' });
        }
        
        // Create the candidate profile linked to the user account
        const newCandidate = new Candidate({
            fullname,
            user: user._id,
            skills
        });
        await newCandidate.save();
        // Save resume linked to candidate
    const resume = new Resume({
      candidate: newCandidate._id,
      filePath: req.file.path,
      filename: req.file.filename
    });
    const newResume = await resume.save();

    // Link resume to candidate
    newCandidate.resumes.push(newResume._id);
    await newCandidate.save();

        //Respond with success message and candidate data
        res.status(201).json({ 
            message: 'Candidate registered successfully.', 
            candidate: {
                id: newCandidate._id,
                fullname: newCandidate.fullname,
                email: user.email,
                skills: newCandidate.skills,
        resumes: newCandidate.resumes
            }
        });
    } catch (error) {
        // Handle server errors
        console.error(error.message);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

const applyJob = async (req, res) => {
  const jobId= req.params.id;
  console.log(`${jobId}`);
  const candidateId=await Candidate.findOne({ user: req.user._id })
 console.log(`${candidateId}`);
  try {
    // Check if the job and candidate exist
    const job = await Job.findOne(req.params.jobId);
    console.log(`${job}`);
    const candidate = await Candidate.findById(candidateId._id);
console.log(`${candidate}`);
    if (!job || !candidate) {
      return res.status(404).json({ message: 'Job or candidate not found.' });
    }

    // Check for an existing application
    const existingApplication = await Application.findOne({ job: jobId, candidate: candidateId });
    if (existingApplication) {
      return res.status(409).json({ message: 'Candidate has already applied for this job.' });
    }

    // Create and save the new application to the database
    const newApplication = new Application({
      job: jobId,
      candidate: candidateId,
      status: 'Pending'
    });
    await newApplication.save();

    // Update the job and candidate documents with the new application ID
    candidate.applications.push(newApplication._id);
    await job.save();
    await candidate.save();

    res.status(201).json(newApplication);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get application status for a specific candidate
const getMyApplication= (req, res) => {
    const candidateId = parseInt(req.params.candidateId);
    const candidateApplications = applications.filter(app => app.candidateId === candidateId);
    if (candidateApplications.length === 0) {
        return res.status(404).json({ message: 'No applications found for this candidate.' });
    }

    const applicationsWithDetails = candidateApplications.map(app => {
        const job = jobs.find(j => j.id === app.jobId);
        return {
            applicationId: app.id,
            jobTitle: job ? job.title : 'Unknown Job',
            company: job ? job.company : 'Unknown Company',
            status: app.status,
            appliedAt: app.appliedAt
        };
    });

    res.json(applicationsWithDetails);
};

module.exports={candidateRegister,applyJob,getMyApplication};