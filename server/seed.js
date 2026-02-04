const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Job = require('./models/Job');

const path = require('path');
dotenv.config({ path: path.join(__dirname, '.env') });

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        await User.deleteMany();
        await Job.deleteMany();

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('password123', salt);

        const users = await User.insertMany([
            { name: 'John Doe', email: 'john@example.com', password: hashedPassword, role: 'seeker' },
            { name: 'Tech Corp', email: 'hr@techcorp.com', password: hashedPassword, role: 'employer', profile: { companyName: 'Tech Corp' } },
            { name: 'Admin User', email: 'admin@example.com', password: hashedPassword, role: 'admin' }
        ]);

        const employerId = users[1]._id;

        await Job.create([
            { employer: employerId, title: 'Senior Frontend Developer', description: 'Expert React and Tailwind CSS skills required.', company: 'Tech Corp', location: 'Remote', salary: '$120k - $150k', type: 'Full-time', category: 'Development' },
            { employer: employerId, title: 'Backend Engineer (Node.js)', description: 'Deep understanding of Express and MongoDB.', company: 'Tech Corp', location: 'New York, NY', salary: '$130k - $160k', type: 'Full-time', category: 'Development' },
            { employer: employerId, title: 'UI/UX Designer', description: 'Create beautiful user interfaces using Figma and Adobe XD.', company: 'Tech Corp', location: 'San Francisco, CA', salary: '$110k - $140k', type: 'Full-time', category: 'Design' },
            { employer: employerId, title: 'Digital Marketing Manager', description: 'Experience in SEO, SEM, and social media campaigns.', company: 'Tech Corp', location: 'Austin, TX', salary: '$90k - $120k', type: 'Full-time', category: 'Marketing' },
            { employer: employerId, title: 'Sales Representative', description: 'Build relationships and close deals with enterprise clients.', company: 'Tech Corp', location: 'Remote', salary: '$70k + Commission', type: 'Full-time', category: 'Sales' },
            { employer: employerId, title: 'Product Manager', description: 'Lead product development from conception to launch.', company: 'Tech Corp', location: 'Remote', salary: '$140k - $180k', type: 'Full-time', category: 'Product' },
            { employer: employerId, title: 'Junior Web Developer', description: 'Great opportunity for entry-level developers to learn.', company: 'Tech Corp', location: 'Chicago, IL', salary: '$60k - $80k', type: 'Internship', category: 'Development' }
        ]);

        console.log('Data Seeded');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedData();
