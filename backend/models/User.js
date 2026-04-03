const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, },
    role: {
        type: String,
        enum: ['teacher', 'student'],
        default: 'student'
    },
    creatAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UseeerSchema);