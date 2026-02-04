const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Job = require('./models/Job');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const checkDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        const userCount = await User.countDocuments();
        const jobCount = await Job.countDocuments();

        console.log(`Users in DB: ${userCount}`);
        console.log(`Jobs in DB: ${jobCount}`);

        const users = await User.find({}, 'name email role');
        console.log('Users:', JSON.stringify(users, null, 2));

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

checkDB();
