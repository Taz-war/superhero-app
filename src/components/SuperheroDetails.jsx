import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function SuperheroDetails({ hero }) {
  const [showFullDetails, setShowFullDetails] = useState(false);

  if (!hero)
    return <div className="py-10 text-center text-gray-400">Loading...</div>;

  return (
    <div className="bg-gradient-to-r from-gray-800 via-gray-900 to-black min-h-screen text-white">
      <div className="container mx-auto p-8">
        
        <div className="mb-6 text-left">
          <Link
            to="/"
            className="inline-block text-blue-500 hover:underline font-semibold"
          >
            ← Back to List
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="flex justify-center">
            <img
              src={
                hero.image.url ||
                "https://via.placeholder.com/240x280?text=No+Image"
              }
              alt={hero.name}
              className={`w-full max-w-md object-cover rounded-lg shadow-lg transition-all duration-300 ease-in-out transform ${
                showFullDetails ? "hover:scale-110" : "hover:scale-105"
              }`}
            />
          </div>

         
          <div className="space-y-8">
            
            <h2 className="text-5xl font-extrabold text-yellow-400">
              {hero.name}
            </h2>

            
            <div className="space-y-4">
              <h3 className="text-3xl font-semibold text-blue-600">
                Biography
              </h3>
              <div className="text-gray-300 space-y-2">
                <p>
                  <strong>Full Name:</strong>{" "}
                  {hero.biography["full-name"] || "Unknown"}
                </p>
                <p>
                  <strong>Alter Egos:</strong>{" "}
                  {hero.biography["alter-egos"] || "None"}
                </p>
                <p>
                  <strong>Aliases:</strong>{" "}
                  {hero.biography.aliases.join(", ") || "None"}
                </p>
                <p>
                  <strong>Place of Birth:</strong>{" "}
                  {hero.biography["place-of-birth"] || "Unknown"}
                </p>
                <p>
                  <strong>First Appearance:</strong>{" "}
                  {hero.biography["first-appearance"] || "Unknown"}
                </p>
                <p>
                  <strong>Publisher:</strong>{" "}
                  {hero.biography.publisher || "Unknown"}
                </p>
                <p>
                  <strong>Alignment:</strong>{" "}
                  {hero.biography.alignment || "Unknown"}
                </p>
              </div>
            </div>

            
            <div className="text-center">
              <button
                className="inline-block text-blue-500 hover:underline font-semibold"
                onClick={() => setShowFullDetails(!showFullDetails)}
              >
                {showFullDetails ? "Show Less" : "View Full Details →"}
              </button>
            </div>

            
            {showFullDetails && (
              <>
                
                <div className="space-y-4">
                  <h3 className="text-3xl font-semibold text-blue-600">
                    Appearance
                  </h3>
                  <div className="text-gray-300 space-y-2">
                    <p>
                      <strong>Gender:</strong>{" "}
                      {hero.appearance.gender || "Unknown"}
                    </p>
                    <p>
                      <strong>Race:</strong> {hero.appearance.race || "Unknown"}
                    </p>
                    <p>
                      <strong>Height:</strong>{" "}
                      {hero.appearance.height.join(" / ") || "Unknown"}
                    </p>
                    <p>
                      <strong>Weight:</strong>{" "}
                      {hero.appearance.weight.join(" / ") || "Unknown"}
                    </p>
                    <p>
                      <strong>Eye Color:</strong>{" "}
                      {hero.appearance["eye-color"] || "Unknown"}
                    </p>
                    <p>
                      <strong>Hair Color:</strong>{" "}
                      {hero.appearance["hair-color"] || "Unknown"}
                    </p>
                  </div>
                </div>

                
                <div className="space-y-4">
                  <h3 className="text-3xl font-semibold text-blue-600">
                    Power Stats
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-gray-300">
                    {Object.entries(hero.powerstats).map(([stat, value]) => (
                      <div key={stat} className="flex justify-between">
                        <span className="font-medium capitalize">{stat}:</span>
                        <span>{value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                
                <div className="space-y-4">
                  <h3 className="text-3xl font-semibold text-blue-600">
                    Connections
                  </h3>
                  <div className="text-gray-300 space-y-2">
                    <p>
                      <strong>Group Affiliation:</strong>{" "}
                      {hero.connections["group-affiliation"] || "Unknown"}
                    </p>
                    <p>
                      <strong>Relatives:</strong>{" "}
                      {hero.connections.relatives || "Unknown"}
                    </p>
                  </div>
                </div>

               
                <div className="space-y-4">
                  <h3 className="text-3xl font-semibold text-blue-600">Work</h3>
                  <div className="text-gray-300 space-y-2">
                    <p>
                      <strong>Occupation:</strong>{" "}
                      {hero.work.occupation || "Unknown"}
                    </p>
                    <p>
                      <strong>Base:</strong> {hero.work.base || "Unknown"}
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
