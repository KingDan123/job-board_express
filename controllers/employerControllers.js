const Employer = require('../models/Employer');
const User = require('../models/User');
const Job = require('../models/Job');

// Register a new employer profile

const registerEmployer = async (req, res) => {
  const { companyName, industry, website, description, user } = req.body;
  try {
    // Check if a user with this ID exists
    const userId = await User.findById(user);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if an employer profile already exists for this user
    const existingEmployer = await Employer.findOne({ user: userId });
    if (existingEmployer) {
      return res.status(400).json({ message: 'Employer profile already exists for this user' });
    }

    const newEmployer = new Employer({
      companyName,
      user: userId,
      industry,
      website,
      description,
    });

    const employer = await newEmployer.save();
    res.status(201).json({ message: 'Employer profile created successfully', employer });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get employer profile by user ID
const getEmployerProfile = async (req, res) => {
  try {
    const employer = await Employer.findOne({ user: req.params.userId }).populate('jobPosted');
    if (!employer) {
      return res.status(404).json({ message: 'Employer profile not found' });
    }
    res.status(200).json(employer);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update employer profile
const updateEmployerProfile = async (req, res) => {
  try {
    const employer = await Employer.findById(req.params.id);
    if (!employer) {
      return res.status(404).json({ message: 'Employer profile not found' });
    }

    // Update fields
    employer.companyName = req.body.companyName || employer.companyName;
    employer.industry = req.body.industry || employer.industry;
    employer.website = req.body.website || employer.website;
    employer.description = req.body.description || employer.description;

    const updatedEmployer = await employer.save();
    res.status(200).json({ message: 'Employer profile updated successfully', updatedEmployer });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create a new job posting
const postJob = async (req, res) => {
  const { title, description, location, salary,requirement,jobType } = req.body;
  try {
    const employer = await Employer.findById(req.params.employerId);
    if (!employer) {
      return res.status(404).json({ message: 'Employer not found' });
    }

    const newJob = new Job({
      title,
      description,
      location,
      salary,
      jobType,
      requirement,
      company: employer._id,
    });

    const job = await newJob.save();

    // Add job to the employer's jobPosted array
    employer.jobPosted.push(job._id);
    await employer.save();

    res.status(201).json({ message: 'Job posted successfully', job });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all jobs posted by a specific employer
const getEmployerJobs = async (req, res) => {
  try {
    const employer = await Employer.findById(req.params.employerId).populate('jobPosted');
    if (!employer) {
      return res.status(404).json({ message: 'Employer not found' });
    }
    res.status(200).json(employer.jobPosted);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update a specific job post
const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if the authenticated user is the one who posted the job
    const employer = await Employer.findOne({ user: req.user.id });
    if (!employer || !job.postedBy.equals(employer._id)) {
      return res.status(403).json({ message: 'Not authorized to update this job' });
    }

    // Update job fields based on request body
    job.title = req.body.title || job.title;
    job.description = req.body.description || job.description;
    job.location = req.body.location || job.location;
    job.salary = req.body.salary || job.salary;
    job.jobType = req.body.jobType || job.jobType;

    const updatedJob = await job.save();
    res.status(200).json({ message: 'Job updated successfully', updatedJob });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete a specific job post
const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if the authenticated user is the one who posted the job
    const employer = await Employer.findOne({ user: req.user.id });
    if (!employer || !job.postedBy.equals(employer._id)) {
      return res.status(403).json({ message: 'Not authorized to delete this job' });
    }

    // Remove the job from the employer's jobPosted array
    await Employer.updateOne(
      { _id: employer._id },
      { $pull: { jobPosted: job._id } }
    );
    
    await job.deleteOne(); // or await job.remove(); depending on Mongoose version

    res.status(200).json({ message: 'Job deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports={getEmployerJobs,getEmployerProfile,postJob,registerEmployer,updateEmployerProfile,updateJob,deleteJob};