import React from "react";
import { Link } from "react-router-dom";

export default function SuperheroCard({ hero }) {
  return (
    <Link
      to={`/superhero/${hero.id}`}
      className="group bg-gray-800 text-white shadow-lg rounded-lg overflow-hidden flex flex-col h-full transition-all duration-300 hover:scale-105 hover:shadow-xl transform"
    >
     
      <img
        src={
          hero.image.url || "https://via.placeholder.com/240x280?text=No+Image"
        }
        alt={hero.name}
        className="w-full h-60 object-cover group-hover:opacity-90 transition-opacity"
      />

      <div className="p-6 flex flex-col justify-between h-full">
    
        <h3 className="text-2xl font-semibold text-left group-hover:text-yellow-400 transition-colors">
          {hero.name}
        </h3>

      
        <div className="text-xs text-gray-300 mt-3 line-clamp-2">
          <strong>Occupation:</strong> {hero.work.occupation || "Unknown"}
        </div>
        <div className="text-xs text-gray-300 mt-1 line-clamp-2">
          <strong>Group Affiliation:</strong>{" "}
          {hero.connections["group-affiliation"] || "Unknown"}
        </div>

       
        <div className="text-xs text-gray-300 mt-2">
          <strong>Power:</strong> {hero.powerstats.power || "N/A"} |{" "}
          <strong>Combat:</strong> {hero.powerstats.combat || "N/A"}
        </div>

       
        <div className="mt-auto text-center">
          <span className="text-blue-500 hover:underline font-semibold">
            View Details →
          </span>
        </div>
      </div>
    </Link>
  );
}
