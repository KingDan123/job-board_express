// Candidate applies for a job
const applyJob=async (req, res) => {
  const application = new Application({
    job: req.body.jobId,
    candidate: req.body.candidateId,
  });

  try {
    const newApplication = await application.save();
    res.status(201).json(newApplication);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

//Employer updates application status
const updateApplication=async (req, res) => {
  try {
    const { status } = req.body;
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    application.status = status;
    const updatedApplication = await application.save();
    res.json(updatedApplication);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports={applyJob,updateApplication};