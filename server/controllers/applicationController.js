const Application = require('../models/Application');
const Job = require('../models/Job');

exports.applyForJob = async (req, res) => {
    try {
        const { jobId } = req.params;
        const { name, email, resume } = req.body;
        const job = await Job.findById(jobId);
        if (!job) return res.status(404).json({ msg: 'Job not found' });

        let applicationData = {
            job: jobId,
            resume: resume || ''
        };

        if (req.user) {
            const existingApp = await Application.findOne({ job: jobId, applicant: req.user.id });
            if (existingApp) return res.status(400).json({ msg: 'Already applied' });
            applicationData.applicant = req.user.id;
        } else {
            // Guest apply
            if (!name || !email) {
                return res.status(400).json({ msg: 'Name and email are required for guest application' });
            }
            applicationData.guestName = name;
            applicationData.guestEmail = email;
        }

        const newApp = new Application(applicationData);
        const app = await newApp.save();
        res.json(app);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getApplicationsByEmployer = async (req, res) => {
    try {
        // Find jobs posted by this employer
        const jobs = await Job.find({ employer: req.user.id });
        const jobIds = jobs.map(job => job._id);

        // Find applications for these jobs
        const applications = await Application.find({ job: { $in: jobIds } })
            .populate('job', 'title')
            .populate('applicant', 'name email profile');

        res.json(applications);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getMyApplications = async (req, res) => {
    try {
        const applications = await Application.find({ applicant: req.user.id })
            .populate('job', 'title company location status');
        res.json(applications);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.updateApplicationStatus = async (req, res) => {
    try {
        const { status } = req.body;
        if (!['pending', 'accepted', 'rejected'].includes(status)) {
            return res.status(400).json({ msg: 'Invalid status' });
        }

        let application = await Application.findById(req.params.id).populate('job');
        if (!application) return res.status(404).json({ msg: 'Application not found' });

        // Check if the user is the employer who posted the job
        if (application.job.employer.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        application.status = status;
        await application.save();

        res.json(application);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
