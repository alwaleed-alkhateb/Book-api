const mongoose = require('mongoose');
const joi = require('joi');


const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 20,
        unique: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        minlength: 13,
        maxlength: 50,
        unique: true
    },
    password: {
        type: String,
        trim: true,
        minlength: 8,
        maxlength: 1024
    },
    isAdmin: {
        type: Boolean,
        default: false
    }
})

// UserSchema.methods = function generateToken() {
//     return jwt.sign({ id: this._id, username: this.username, isAdmin: this.isAdmin }, process.env.JWT_SECRET, { expiresIn: '1d' })
// }



const User = mongoose.model('User', UserSchema)

function UserValidate(obj) {
    valid = {
        username: joi.string().trim().min(3).max(20).required(),
        email: joi.string().trim().min(5).max(50).required().email(),
        password: joi.string().trim().min(8).max(1024).required(),
    };
    const schema = joi.object(valid);
    return schema.validate(obj)
}

function UserLoggerValidate(obj) {
    const schema = joi.object({
        email: joi.string().trim().min(5).max(50).required().email(),
        password: joi.string().trim().min(8).max(1024).required(),
    });
    return schema.validate(obj)
}

function UserUpdaterValidate(obj) {
    const schema = joi.object({
        username: joi.string().trim().min(3).max(20),
        email: joi.string().trim().min(5).max(50).email(),
        password: joi.string().trim().min(8).max(1024),
    });
    return schema.validate(obj)
}


module.exports = {
    User,
    UserValidate,
    UserLoggerValidate,
    UserUpdaterValidate,
}