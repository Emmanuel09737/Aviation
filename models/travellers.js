const mongoose = require('mongoose');

const travelerSchemea = mongoose.Schema({
    passengers: {
        type: String,
        required: [true, 'Please provide your travelers ID']
    },
    numberOfTravelers: {
        type: Number,
        required: [true, 'Please provide number of travelers']
    },
    travellers: {
        type: String,
        required: true,
        enum: ['Adult&Infant', 'Adult', 'Child', 'Teens', 'Infant']
    }
});


const Travelers = mongoose.model('Traveler', travelerSchemea);


module.exports = Travelers;