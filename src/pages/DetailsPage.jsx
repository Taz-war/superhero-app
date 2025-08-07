import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchSuperheroById } from "../api/superheroApi";
import SuperheroDetails from "../components/SuperheroDetails";

export default function DetailsPage() {
  const { id } = useParams();
  const [hero, setHero] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSuperheroById(id)
      .then(setHero)
      .finally(() => setLoading(false));
  }, [id]);

  return loading ? (
    <div className="py-10 text-center">Loading...</div>
  ) : (
    <SuperheroDetails hero={hero} />
  );
}
