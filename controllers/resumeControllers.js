const Resume = require('../models/Resume');
const Candidate = require('../models/Candidate');
const upload = require('../middleware/multerMiddleware');

// Upload a candidate's resume
const uploadResume = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded.' });
    }

    try {
        // Find the candidate from the authenticated user ID
        const candidate = await Candidate.findOne({ user: req.user._id });
        if (!candidate) {
            return res.status(404).json({ message: 'Candidate profile not found.' });
        }

        // Create a new resume document in the database
        const resume = new Resume({
            candidate: candidate._id,
            filePath: req.file.path,
            filename: req.file.filename 
        });

        const newResume = await resume.save();

        candidate.resumes.push(newResume._id);
        await candidate.save();

        res.status(201).json({ 
            message: 'Resume uploaded successfully.',
            resume: newResume 
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

module.exports = {
    uploadResume
};