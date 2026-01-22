const mongoose = require('mongoose')

const ExternalDataSchema = new mongoose.Schema({
    userId: String,
    completed: Boolean,
    title: String
})

module.exports = mongoose.model('ExternalData', ExternalDataSchema);