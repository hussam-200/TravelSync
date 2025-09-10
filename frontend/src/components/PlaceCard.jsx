import React from "react";

const PlaceCard = ({ place }) => {
  return (
    <div className="border p-4 rounded-lg shadow-md">
      <h3 className="text-xl font-bold">{place.name}</h3>
      <p>Location: {place.location}</p>
      <p>{place.description}</p>
      {place.image && <img src={place.image} alt={place.name} className="w-full h-48 object-cover mt-2 rounded" />}
      {place.visitingInfo && <p>Visiting Info: {place.visitingInfo}</p>}
      {place.mapLocation && <p>Map: {place.mapLocation}</p>}
    </div>
  );
};

export default PlaceCard;
