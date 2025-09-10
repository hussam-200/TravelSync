const Reservation = require("../models/Reservation");

exports.getReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({}).populate("user", "name email");
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getReservationById = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id).populate("user", "name email");
    if (reservation) {
      res.json(reservation);
    } else {
      res.status(404).json({ message: "Reservation not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createReservation = async (req, res) => {
  const { user, type, bookingDetails } = req.body;

  try {
    const reservation = new Reservation({
      user,
      type,
      bookingDetails,
    });

    const createdReservation = await reservation.save();
    res.status(201).json(createdReservation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateReservation = async (req, res) => {
  const { user, type, bookingDetails } = req.body;

  try {
    const reservation = await Reservation.findById(req.params.id);

    if (reservation) {
      reservation.user = user || reservation.user;
      reservation.type = type || reservation.type;
      reservation.bookingDetails = bookingDetails || reservation.bookingDetails;

      const updatedReservation = await reservation.save();
      res.json(updatedReservation);
    } else {
      res.status(404).json({ message: "Reservation not found" });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);

    if (reservation) {
      await reservation.deleteOne();
      res.json({ message: "Reservation removed" });
    } else {
      res.status(404).json({ message: "Reservation not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

