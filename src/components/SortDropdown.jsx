import React from "react";

export default function SortDropdown({ value, onChange }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="ml-2 px-4 py-2 border-2 border-gray-700 rounded-md shadow-lg bg-gray-800 text-white focus:outline-none focus:ring-4 focus:ring-blue-500 transition-all duration-300 ease-in-out hover:border-blue-500"
    >
      <option value="name">Name (A-Z)</option>
      <option value="-name">Name (Z-A)</option>
    </select>
  );
}
