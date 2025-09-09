const Employer = require('../models/Employer');
const Job = require('../models/Job');

//Create a new job listing
const createJob = async (req, res) => {
  const { title, description, company, location, requirement, salary } = req.body;
  const employer = await Employer.findById(req.params.employerId);
      if (!employer) {
        return res.status(404).json({ message: 'Employer not found' });
      }
  if (!title || !description || !company) {
    return res.status(400).json({ message: 'Title, description, and company are required.' });
  }

  try {
    const newJob = new Job({
      title,
      description,
      company,
      location,
      requirement,
      salary,
      employer: employerId,
    });

    const savedJob = await newJob.save();
     // Add job to the employer's jobPosted array
    employer.jobPosted.push(savedJob._id);
    await employer.save();
    res.status(201).json(savedJob);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

//Get all job listings with optional filtering

const getJobs = async (req, res) => {
  const { location, keyword } = req.query;
  const filter = {};

  if (location) {
    filter.location = { $regex: new RegExp(location, 'i') };
  }
  if (keyword) {
    filter.$or = [
      { title: { $regex: new RegExp(keyword, 'i') } },
      { description: { $regex: new RegExp(keyword, 'i') } },
      { company: { $regex: new RegExp(keyword, 'i') } },
    ];
  }

  try {
    const jobs = await Job.find(filter).populate('company', 'companyName');
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

//Get a single job listing by ID
const getJobById = async (req, res) => {
  try {
    const jobbyId = await Job.findById(req.params.jobId).populate('company', 'companyName');
    if (!jobbyId) {
      return res.status(404).json({ message: 'Job not found id.' });
    }
    res.json(jobbyId);
  } catch (error) {
     res.status(500).json({ message: 'Server error', error: error.message });
  }
};

//Get all job listings for a specific employer
const getMyJobs = async (req, res) => {
  try {
    // Find the employer profile 
    const employerProfile = await Employer.findOne({ user: req.user._id });
    if (!employerProfile) {
      return res.status(404).json({ message: 'Employer profile not found for this user.' });
    }

    // find all associated jobs
    const jobs = await Job.find({ company: employerProfile._id }).populate('company', 'companyName');

    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

//Update a job listing
const updateJob = async (req, res) => {
  try {
    const { title, description, location, salary } = req.body;
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({ message: 'Job not found update' });
    }

    job.title = title || job.title;
    job.description = description || job.description;
    job.location = location || job.location;
    job.salary = salary || job.salary;

    const updatedJob = await job.save();
    res.json(updatedJob);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

//Delete a job listing
const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({ message: 'Job not found delete' });
    }

    await job.deleteOne();
    res.json({ message: 'Job removed successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

//Get the total count of all job listings

const getJobCount = async (req, res) => {
  try {
    const jobCount = await Job.countDocuments();
    res.json({ count: jobCount });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createJob,
  getJobs,
  getJobById,
  getMyJobs,
  updateJob,
  deleteJob,
  getJobCount
};