const mongoose = require("mongoose");

const touristPlaceSchema = mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String },
  visitingInfo: { type: String },
  mapLocation: { type: String },
}, { timestamps: true });

const TouristPlace = mongoose.model("TouristPlace", touristPlaceSchema);

module.exports = TouristPlace;

