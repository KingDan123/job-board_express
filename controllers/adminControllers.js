const User = require('../models/User');
const Job = require('../models/Job');
const Application = require('../models/Application');

// Get admin dashboard statistics
const getAdminDashboardData = async (req, res) => {
    try {
        // Get counts for key models
        const totalJobs = await Job.countDocuments();
        const totalCandidates = await User.countDocuments({ role: 'Candidate' });
        const totalEmployers = await User.countDocuments({ role: 'Employer' });
        const totalApplications = await Application.countDocuments();

        // Get application statistics by status
        const applicationsByStatus = await Application.aggregate([
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 }
                }
            }
        ]);

        // Get user management data (list of all users)
        const allUsers = await User.find().select('-password');

        res.json({
            statistics: {
                totalJobs,
                totalCandidates,
                totalEmployers,
                totalApplications,
                applicationsByStatus,
            },
            users: allUsers,
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Delete a user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Optional: Also delete associated data (jobs, applications, resumes)
        if (user.role === 'employer') {
            await Job.deleteMany({ employer: user._id });
        }
        await Application.deleteMany({ candidate: user._id });

        await user.deleteOne();

        res.json({ message: 'User and associated data removed' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    getAdminDashboardData,
    deleteUser,
};