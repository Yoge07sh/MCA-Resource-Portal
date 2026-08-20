const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/mca_portal');
        console.log('db connceted successfully');

    } catch (err) {
        console.log(err);
    }
}

module.exports = connectDB;