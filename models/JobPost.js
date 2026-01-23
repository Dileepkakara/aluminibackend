const mongoose = require('mongoose');

const jobPostSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  company: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  salary: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  jobType: {
    type: String,
    enum: ['Full Time', 'Part Time', 'Contract', 'Internship'],
    default: 'Full Time'
  },
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  postedByName: {
    type: String,
    default: 'Alumni'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  applications: [{
    studentId: mongoose.Schema.Types.ObjectId,
    studentName: String,
    appliedAt: { type: Date, default: Date.now }
  }]
});

module.exports = mongoose.model('Job', jobPostSchema);
