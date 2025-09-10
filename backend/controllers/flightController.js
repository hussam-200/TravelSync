const Flight = require("../models/Flight");

exports.getFlights = async (req, res) => {
  try {
    const flights = await Flight.find({});
    res.json(flights);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getFlightById = async (req, res) => {
  try {
    const flight = await Flight.findById(req.params.id);
    if (flight) {
      res.json(flight);
    } else {
      res.status(404).json({ message: "Flight not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createFlight = async (req, res) => {
  const { flightNumber, airline, departure, destination, departureTime, arrivalTime, price, availableSeats } = req.body;

  try {
    const flight = new Flight({
      flightNumber,
      airline,
      departure,
      destination,
      departureTime,
      arrivalTime,
      price,
      availableSeats,
    });

    const createdFlight = await flight.save();
    res.status(201).json(createdFlight);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateFlight = async (req, res) => {
  const { flightNumber, airline, departure, destination, departureTime, arrivalTime, price, availableSeats } = req.body;

  try {
    const flight = await Flight.findById(req.params.id);

    if (flight) {
      flight.flightNumber = flightNumber || flight.flightNumber;
      flight.airline = airline || flight.airline;
      flight.departure = departure || flight.departure;
      flight.destination = destination || flight.destination;
      flight.departureTime = departureTime || flight.departureTime;
      flight.arrivalTime = arrivalTime || flight.arrivalTime;
      flight.price = price || flight.price;
      flight.availableSeats = availableSeats || flight.availableSeats;

      const updatedFlight = await flight.save();
      res.json(updatedFlight);
    } else {
      res.status(404).json({ message: "Flight not found" });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteFlight = async (req, res) => {
  try {
    const flight = await Flight.findById(req.params.id);

    if (flight) {
      await flight.deleteOne();
      res.json({ message: "Flight removed" });
    } else {
      res.status(404).json({ message: "Flight not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
