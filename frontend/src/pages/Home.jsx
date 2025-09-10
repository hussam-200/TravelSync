import React from "react";
import SearchBar from "../components/SearchBar";
import PlaceCard from "../components/PlaceCard";

const Home = () => {
  const handleSearch = (type, query) => {
    console.log(`Searching for ${type} with query: ${query}`);
    // Implement navigation to search results page
  };

  const featuredPlaces = [
    {
      name: "Petra",
      location: "Ma`an Governorate",
      description: "An archaeological city in southern Jordan, famous for its rock-cut architecture and water conduit system.",
      image: "https://via.placeholder.com/150/FF0000/FFFFFF?text=Petra",
      visitingInfo: "Open daily 6 AM - 6 PM",
      mapLocation: "30.3285° N, 35.4444° E",
    },
    {
      name: "Wadi Rum",
      location: "Aqaba Governorate",
      description: "A protected desert wilderness in southern Jordan, famous for its stunning desert landscapes, rock formations, and ancient petroglyphs.",
      image: "https://via.placeholder.com/150/0000FF/FFFFFF?text=Wadi+Rum",
      visitingInfo: "Open 24/7",
      mapLocation: "29.5658° N, 35.4121° E",
    },
  ];

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold text-center my-6">Welcome to TravelSync</h2>
      <SearchBar onSearch={handleSearch} />

      <section className="my-8">
        <h3 className="text-2xl font-bold mb-4">Featured Tourist Places</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredPlaces.map((place, index ) => (
            <PlaceCard key={index} place={place} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
