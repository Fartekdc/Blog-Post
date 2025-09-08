const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const usersSchema = new Schema({
    username: {
        type: String,
        require: true,
        unique: true
    },
   email: {
       type: String,
       require: true,
       unique: true
   },
    password: {
        type: String,
        require: true,
       
    },
    isVerified: {
        type: Boolean,
        default: false
       
    },
    verificationCode: String
},{timestamps: true});

module.exports = mongoose.model('users', usersSchema);