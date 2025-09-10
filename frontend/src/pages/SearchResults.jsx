import React from "react";

const SearchResults = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold text-center my-6">Search Results</h2>
      <div className="flex flex-col md:flex-row gap-4">
        <aside className="md:w-1/4 bg-gray-100 p-4 rounded-lg">
          <h3 className="text-xl font-bold mb-4">Filters</h3>
          {/* Placeholder for filter options */}
          <div className="mb-4">
            <h4 className="font-semibold">Price Range</h4>
            <input type="range" className="w-full" />
          </div>
          <div className="mb-4">
            <h4 className="font-semibold">Rating</h4>
            <input type="range" className="w-full" />
          </div>
          {/* Add more filters as needed */}
        </aside>
        <main className="md:w-3/4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">Results</h3>
            <select className="p-2 border rounded">
              <option>Sort by: Cheapest</option>
              <option>Sort by: Fastest</option>
              <option>Sort by: Best Match</option>
            </select>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {/* Placeholder for search result cards */}
            <div className="border p-4 rounded-lg shadow-md">
              <h4 className="font-bold">Result Item 1</h4>
              <p>Details about result item 1</p>
            </div>
            <div className="border p-4 rounded-lg shadow-md">
              <h4 className="font-bold">Result Item 2</h4>
              <p>Details about result item 2</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SearchResults;
