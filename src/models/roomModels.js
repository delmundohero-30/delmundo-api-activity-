const mongoose = require('mongoose');

// This is the "Rule Book" for a Room
const roomSchema = new mongoose.Schema({
    roomNumber: {
        type: Number, // Number: 101
        required: true,
        unique: true, // No duplicate room numbers allowed
        min:[100, 'Room number must be 3 digits'], // Custom error nessage if roow number < 100
    },
    type: {
    type: String, // Text: "Single", "Suite"
        required: true,
    },
    price: {
        type: Number,
        required: true,
    min:[0, 'Price cannot be negative'], // Custom error message if price < 0
    },
    isBooked:{
        type: Boolean,
        default: false,
    },
    maintenanceLog: [
        {

        date: { type: Date, default: Date.now },
        issue: String, // e.g., "Broken AC"
        fixed: Boolean
        }
    ],    

});
module.exports = mongoose.model('room', roomSchema);


