const User = require('../models/userModel');
const jwt = require('jsonwebtoken');

exports.signUp = async (req, res, next) => {
    const {
        fullname,
        email,
        username,
        password,
        passwordConfirm
    } = req.body; //Object destructuring

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return next(new Error('User already exists.', 400));
    }

    const user = new User({
        fullname,
        email,
        username,
        password,
        passwordConfirm
    });

    const result = await user.save();
    res.status(201).json({
        message: 'User created successfully',
        result
    });
}


exports.login = async (req, res, next) => {

}