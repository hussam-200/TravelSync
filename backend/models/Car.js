const mongoose = require("mongoose");

const carSchema = mongoose.Schema({
  make: { type: String, required: true },
  model: { type: String, required: true },
  year: { type: Number, required: true },
  pricePerDay: { type: Number, required: true },
  location: { type: String, required: true },
  availableCars: { type: Number, required: true },
}, { timestamps: true });

const Car = mongoose.model("Car", carSchema);

module.exports = Car;
