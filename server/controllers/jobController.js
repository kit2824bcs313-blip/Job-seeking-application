const Job = require('../models/Job');

exports.getJobs = async (req, res) => {
    try {
        const { title, location, type, category } = req.query;
        let query = {};
        if (title) query.title = { $regex: title, $options: 'i' };
        if (location) query.location = { $regex: location, $options: 'i' };
        if (type) query.type = type;
        if (category) query.category = category;

        const jobs = await Job.find(query).sort({ salary: -1, createdAt: -1 }); // Basic sort
        res.json(jobs);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.createJob = async (req, res) => {
    try {
        const newJob = new Job({ ...req.body, employer: req.user.id });
        const job = await newJob.save();
        res.json(job);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.deleteJob = async (req, res) => {
    try {
        let job = await Job.findById(req.params.id);
        if (!job) return res.status(404).json({ msg: 'Job not found' });
        if (job.employer.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

        await Job.findByIdAndDelete(req.params.id); // Use findByIdAndDelete
        res.json({ msg: 'Job removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.updateJob = async (req, res) => {
    try {
        let job = await Job.findById(req.params.id);
        if (!job) return res.status(404).json({ msg: 'Job not found' });
        if (job.employer.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

        job = await Job.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
        res.json(job);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
