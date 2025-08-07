import React from "react";

export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search superheroes..."
      className="w-full md:w-80 px-4 py-2 border-2 border-gray-700 rounded-md shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-500 bg-gray-800 text-white placeholder-gray-400 transition duration-300 ease-in-out hover:border-blue-500"
    />
  );
}
