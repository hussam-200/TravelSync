const mongoose = require("mongoose");

const flightSchema = mongoose.Schema({
  flightNumber: { type: String, required: true, unique: true },
  airline: { type: String, required: true },
  departure: { type: String, required: true },
  destination: { type: String, required: true },
  departureTime: { type: Date, required: true },
  arrivalTime: { type: Date, required: true },
  price: { type: Number, required: true },
  availableSeats: { type: Number, required: true },
}, { timestamps: true });

const Flight = mongoose.model("Flight", flightSchema);

module.exports = Flight;

