const mongoose = require("mongoose");

const hotelSchema = mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  pricePerNight: { type: Number, required: true },
  rating: { type: Number, min: 1, max: 5 },
  amenities: [{ type: String }],
  availableRooms: { type: Number, required: true },
}, { timestamps: true });

const Hotel = mongoose.model("Hotel", hotelSchema);

module.exports = Hotel;

