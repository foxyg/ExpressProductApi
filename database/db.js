const mongoose = require('mongoose')

const connectToDb = async() => {
    try {
        await mongoose.connect(
             "mongodb://localhost:27017/"
        );
        console.log('MongoDB is connected successfully');
        
    } catch (error) {
        console.error('MongoDB failed to connect', error);
        process.exit(1);        
    }
}

module.exports = connectToDb;