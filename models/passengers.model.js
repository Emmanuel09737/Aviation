const mongoose = require('mongoose');


const passengerSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please provide your title']
    },
    travelers: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Traveler',
    },
    gender: {
        type: String,
        enum: ["Male", "Female", "Other"],
        required: [true, 'Please provide your gender']
    },
      email: {
        type: String,
        required: [true, 'Please provide your email']
    },
      phoneNumber:{
        type: Number,
        required: [false, 'Please provide your phone number'],
        minlength: [11, 'Phone number must be at least 11 characters'],
        maxlength: [11, 'Phone number must be at most 11 characters'],
        match: [/^\d{11}$/]
    },
    DateOfBirth: {
        type: Date,
        required: [true, 'Please provide your date of birith']
    },
     Nationality: {
        type: String,
        enum: ['Nigerian', 'From ECOWAS', 'From Africa', 'From Other Continents'],
        required: [true, 'Please provide your Natonality']
    },
    documentType: {
        type: String,
        enum: ['International Passport', 'National ID Card', 'Voters Card', 'Driver\'s License'],
        required: [true, 'Please provide your document type']
    },
    issued_by: {
        type: String,
        enum: ["Airline", "Travel Agent", "Customer Service"]
    },
    passportNumber: {
        type: String,
        required: [true, 'Please provide your passport number']
    },
    passportExpiryDate: {
        type: Date,
        required: [true, 'Please provide your passport expiry date']
    }
});

const Passenger = mongoose.model('Passenger', passengerSchema);