const mongoose = require('mongoose');

const connectDB = async () => {
    try {

        await mongoose.connect('mongodb://localhost:27017/mi_blog');
        console.log('Connected to the database successfully');

    } catch (error) {
        console.error('Error connecting to the database:', error);
        throw new Error('Database connection failed');
    }   
};

module.exports = connectDB;