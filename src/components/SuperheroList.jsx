import React from "react";
import SuperheroCard from "./SuperheroCard";

export default function SuperheroList({ heroes }) {
  if (!heroes.length)
    return (
      <div className="py-10 text-center text-gray-400 text-lg">
        No superheroes found.
      </div>
    );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 py-8">
      {heroes.map((hero) => (
        <SuperheroCard key={hero.id} hero={hero} />
      ))}
    </div>
  );
}
