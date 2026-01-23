const Job = require('../models/JobPost');

// Create job post
exports.createJob = async (req, res) => {
  try {
    const { title, company, description, salary, location, jobType, postedBy, postedByName } = req.body;
    
    if (!title || !company || !description || !salary || !location) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const job = await Job.create({
      title,
      company,
      description,
      salary,
      location,
      jobType: jobType || 'Full Time',
      postedBy,
      postedByName: postedByName || 'Alumni'
    });
    
    res.status(201).json(job);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create job post' });
  }
};

// Get all job posts
exports.getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
};

// Get jobs by alumni
exports.getJobsByAlumni = async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.params.id }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch alumni jobs' });
  }
};

// Delete job
exports.deleteJob = async (req, res) => {
  try {
    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: 'Job post deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete job' });
  }
};
