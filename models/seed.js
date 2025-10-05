// seed.js

require('dotenv').config();
const mongoose = require('mongoose');
const seedData = require('./utils/seedData');

// --- Models ---
const User = require('./models/User');
const Profile = require('./models/Profile');
const Job = require('./models/Job');
const Agency = require('./models/Agency');
const JobCategory = require('./models/JobCategory');
const Message = require('./models/Message');
const Like = require('./models/Like');
const AgencyRequest = require('./models/AgencyRequest');
const { EventLog } = require('./models/EventLog');
const Notification = require('./models/Notification');
const ImportantEvent = require('./models/ImportantEvent');
const Follower = require('./models/Follower');

const seedDatabase = async () => {
    try {
        // Connect to MongoDB
        const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/jkit-db';
        await mongoose.connect(MONGO_URI, {
            serverSelectionTimeoutMS: 30000 // Give it 30 seconds to connect
        });
        console.log('MongoDB Connected for seeding...');

        // Clear all existing data
        console.log('Clearing existing data...');
        await User.deleteMany();
        await Profile.deleteMany();
        await Job.deleteMany();
        await Agency.deleteMany();
        await JobCategory.deleteMany();
        await Message.deleteMany();
        await Like.deleteMany();
        await AgencyRequest.deleteMany();
        await EventLog.deleteMany();
        await Notification.deleteMany();
        await ImportantEvent.deleteMany();
        await Follower.deleteMany();
        console.log('Data cleared.');

        // Insert new data
        console.log('Inserting seed data...');
        await User.insertMany(Object.values(seedData.users));
        await Profile.insertMany(Object.values(seedData.profiles));
        await Job.insertMany(Object.values(seedData.jobs));
        await Agency.insertMany(Object.values(seedData.agencies));
        await JobCategory.insertMany(seedData.jobCategoryData);
        console.log('Seed data inserted successfully.');

    } catch (error) {
        console.error('Error seeding database:', error);
    } finally {
        // Disconnect from the database
        await mongoose.disconnect();
        console.log('MongoDB disconnected.');
    }
};

// Run the seed function
seedDatabase();