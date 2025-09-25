const mongoose = require('mongoose');
const bcrypt = require('bcrypt');


const userSchema = new mongoose.Schema({
    fullname: {
        type: String,
        required: [true, 'Please provide your full name']
    },
    email: {
        type: String,
        required: [true, 'Please provide your email']
    },
    username: {
        type: String,
        required: [true, 'Please provide your username']  
    },
    password: {
        type: String,
        required: [true, 'Please provide your password'],
        minlength: 8,
        select: false,
    }
}, {timestamps: true});

// Virtual field for password confirmation
userSchema.virtual('passwordConfirm').get(function() {
    return this._passwordConfirm;
}); 

// validate password confirmation
userSchema.pre('save', async function(next) {
    return this._passwordConfirm;   
});


// Hash the password before saving it to the database
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();

    this.password = await bcrypt.hash(this.password, 12);
    this.passwordConfirm = undefined;
    next();
});


// function to check if user password when registering is corrects with the user password logging in
userSchema.methods.correctPassword = async function(candidatePassword, userPassword) {
    return await bcrypt.compare(candidatePassword, userPassword);
}

const User = mongoose.model('User', userSchema);

module.exports = User;