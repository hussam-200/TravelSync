import React from "react";

const CarCard = ({ car }) => {
  return (
    <div className="border p-4 rounded-lg shadow-md">
      <h3 className="text-xl font-bold">{car.make} {car.model}</h3>
      <p>Year: {car.year}</p>
      <p>Location: {car.location}</p>
      <p>Price per day: ${car.pricePerDay}</p>
      <p>Available Cars: {car.availableCars}</p>
    </div>
  );
};

export default CarCard;
