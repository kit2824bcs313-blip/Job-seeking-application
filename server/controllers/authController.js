const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    const { name, email, password, role, companyName } = req.body;
    console.log(`Registration attempt for: ${email}`);
    try {
        let user = await User.findOne({ email });
        if (user) {
            console.log(`User already exists: ${email}`);
            return res.status(400).json({ msg: 'User already exists' });
        }

        user = new User({ name, email, password, role });

        if (role === 'employer' && companyName) {
            user.profile = { ...user.profile, companyName };
        }

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        await user.save();

        const payload = { user: { id: user.id } };

        jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: 360000 }, (err, token) => {
            if (err) throw err;
            console.log(`Registration successful: ${email}`);
            res.json({ token, user: { id: user.id, _id: user.id, name: user.name, role: user.role, profile: user.profile } });
        });
    } catch (err) {
        console.error('Registration Error:', err.message);
        res.status(500).send('Server error');
    }
};

exports.login = async (req, res) => {
    const { email, password } = req.body;
    console.log(`Login attempt for: ${email}`);
    try {
        let user = await User.findOne({ email });
        if (!user) {
            console.log(`User not found: ${email}`);
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            console.log(`Password mismatch for: ${email}`);
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }

        const payload = { user: { id: user.id } };

        jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: 360000 }, (err, token) => {
            if (err) throw err;
            console.log(`Login successful: ${email}`);
            res.json({ token, user: { id: user.id, _id: user.id, name: user.name, role: user.role, profile: user.profile } });
        });
    } catch (err) {
        console.error('Login Error:', err.message);
        res.status(500).send('Server error');
    }
};

exports.getUser = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        if (!user) return res.status(404).json({ msg: 'User not found' });
        res.json(user);
    } catch (err) {
        console.error('Error in getUser:', err.message);
        res.status(500).send('Server error');
    }
};

exports.updateProfile = async (req, res) => {
    try {
        const { name, bio, skills, companyName, location, website } = req.body;

        let user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ msg: 'User not found' });

        if (name) user.name = name;

        // Update profile fields
        user.profile = {
            ...user.profile,
            bio: bio !== undefined ? bio : user.profile.bio,
            skills: skills !== undefined ? skills : user.profile.skills,
            companyName: companyName !== undefined ? companyName : user.profile.companyName,
            location: location !== undefined ? location : user.profile.location,
            website: website !== undefined ? website : user.profile.website
        };

        await user.save();
        res.json(user);
    } catch (err) {
        console.error('Update Profile Error:', err.message);
        res.status(500).send('Server error');
    }
};

exports.getPublicProfile = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('name role profile -_id');
        if (!user) return res.status(404).json({ msg: 'User not found' });
        res.json(user);
    } catch (err) {
        console.error('Get Public Profile Error:', err.message);
        res.status(500).send('Server error');
    }
};
