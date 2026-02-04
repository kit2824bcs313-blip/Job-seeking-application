const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
    job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
    applicant: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Optional for guest apply
    guestName: { type: String }, // For unauthenticated users
    guestEmail: { type: String }, // For unauthenticated users
    resume: { type: String }, // Link or text
    status: { type: String, enum: ['Applied', 'Viewed', 'Shortlisted', 'Rejected'], default: 'Applied' },
    appliedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Application', ApplicationSchema);
