import React, { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [type, setType] = useState("flights");
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(type, query);
  };

  return (
    <form onSubmit={handleSubmit} className="flex space-x-4 p-4 bg-gray-100 rounded-lg">
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="p-2 border rounded"
      >
        <option value="flights">Flights</option>
        <option value="hotels">Hotels</option>
        <option value="cars">Cars</option>
      </select>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
        className="p-2 border rounded flex-grow"
      />
      <button type="submit" className="bg-blue-600 text-white p-2 rounded">
        Search
      </button>
    </form>
  );
};

export default SearchBar;

