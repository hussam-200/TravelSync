import React from "react";

const HotelCard = ({ hotel }) => {
  return (
    <div className="border p-4 rounded-lg shadow-md">
      <h3 className="text-xl font-bold">{hotel.name}</h3>
      <p>Location: {hotel.location}</p>
      <p>Price per night: ${hotel.pricePerNight}</p>
      <p>Rating: {hotel.rating} / 5</p>
      <p>Amenities: {hotel.amenities.join(", ")}</p>
      <p>Available Rooms: {hotel.availableRooms}</p>
    </div>
  );
};

export default HotelCard;
