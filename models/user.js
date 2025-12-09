const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: String,
    level: Number,
    score: Number
});

module.exports = mongoose.model('User', userSchema);
