const mongoose = require("mongoose");

const reservationSchema = mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "User" },
  type: { type: String, required: true, enum: ["flight", "hotel", "car"] },
  bookingDetails: { type: Object, required: true },
}, { timestamps: true });

const Reservation = mongoose.model("Reservation", reservationSchema);

module.exports = Reservation;
