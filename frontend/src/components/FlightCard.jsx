import React from "react";

const FlightCard = ({ flight }) => {
  return (
    <div className="border p-4 rounded-lg shadow-md">
      <h3 className="text-xl font-bold">{flight.airline} - {flight.flightNumber}</h3>
      <p>From: {flight.departure} to {flight.destination}</p>
      <p>Departure: {new Date(flight.departureTime).toLocaleString()}</p>
      <p>Arrival: {new Date(flight.arrivalTime).toLocaleString()}</p>
      <p className="text-lg font-semibold">Price: ${flight.price}</p>
      <p>Available Seats: {flight.availableSeats}</p>
    </div>
  );
};

export default FlightCard;
