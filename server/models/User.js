const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['seeker', 'employer', 'admin'], default: 'seeker' },
    profile: {
        skills: [String],
        experience: String,
        resumeString: String, // Simplified for this demo
        companyName: String,
        companyDescription: String
    },
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
