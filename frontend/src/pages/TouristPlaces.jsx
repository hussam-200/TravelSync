import React, { useState, useEffect } from "react";
import PlaceCard from "../components/PlaceCard";
import axios from "axios";

const TouristPlaces = () => {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTouristPlaces = async () => {
      try {
        const response = await axios.get("/api/touristplaces"); // Adjust API endpoint as needed
        setPlaces(response.data);
        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    };
    fetchTouristPlaces();
  }, []);

  if (loading) return <div className="text-center mt-8">Loading tourist places...</div>;
  if (error) return <div className="text-center mt-8 text-red-600">Error: {error.message}</div>;

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold text-center my-6">Explore Tourist Places in Jordan</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {places.map((place) => (
          <PlaceCard key={place._id} place={place} />
        ))}
      </div>
    </div>
  );
};

export default TouristPlaces;
