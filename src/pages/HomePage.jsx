import { useEffect, useState } from "react";
import { fetchSuperheroes } from "../api/superheroApi";
import SearchBar from "../components/SearchBar";
import SortDropdown from "../components/SortDropdown";
import SuperheroList from "../components/SuperheroList";
import Pagination from "../components/Pagination";

export default function HomePage() {
  const [heroes, setHeroes] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("name");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const perPage = 12;
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchSuperheroes({ page, perPage, filter: search, sort })
      .then((data) => {
        console.log({data})
        setHeroes(data.items || []);
        setTotalPages(data.totalPages);
      })
      .finally(() => setLoading(false));
  }, [page, search, sort]);

  return (
    <div className="bg-gradient-to-r from-blue-800 via-purple-900 to-pink-700 min-h-screen text-white">
      <div className="container mx-auto p-6">
        <h1 className="text-5xl font-extrabold text-center text-yellow-300 mb-10 drop-shadow-xl">
          Superhero Database
        </h1>

        
        <div className="flex flex-col md:flex-row md:justify-between gap-6 mb-6">
          <SearchBar
            value={search}
            onChange={(val) => {
              setSearch(val);
              setPage(1);
            }}
          />
          <SortDropdown value={sort} onChange={setSort} />
        </div>


        {loading ? (
          <div className="text-center py-10 text-xl">
            Loading superheroes...
          </div>
        ) : (
          <>
            
            <SuperheroList heroes={heroes} />

           
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </>
        )}
      </div>
    </div>
  );
}
