import { useEffect, useState } from "react";
import GameCard from "../components/GameCard";
import { fetchGames } from "../services/rawg";
import { mapRAWGGame, type Game } from "../data/games";
import { useSearch } from "../context/SearchContext";
import { SearchX, SlidersHorizontal } from "lucide-react";

const Discover = () => {
  const { searchQuery } = useSearch();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [games, setGames] = useState<Game[]>([]);
  const [pagination, setPagination] = useState({ key: "", page: 1 });
  const [totalGames, setTotalGames] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const categories = [
    "All",
    "Action",
    "Adventure",
    "RPG",
    "Racing",
    "Shooter",
    "Sports",
    "Strategy",
    "Simulation",
  ];

  const paginationKey = JSON.stringify({
    searchQuery,
    selectedCategory,
    sortBy,
  });
  const page = pagination.key === paginationKey ? pagination.page : 1;

  useEffect(() => {
    let active = true;

    const loadGames = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetchGames({
          page,
          pageSize: 20,
          search: searchQuery.trim() || undefined,
          genres:
            selectedCategory === "All"
              ? undefined
              : selectedCategory.toLowerCase(),
          ordering:
            sortBy === "rating-high"
              ? "-rating"
              : sortBy === "rating-low"
                ? "rating"
                : sortBy === "name-asc"
                  ? "name"
                  : sortBy === "name-desc"
                    ? "-name"
                    : undefined,
        });

        if (active) {
          setGames(response.results.map(mapRAWGGame));
          setTotalGames(response.count);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load games."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadGames();

    return () => {
      active = false;
    };
  }, [page, searchQuery, selectedCategory, sortBy]);

  return (
    <main className="mx-auto max-w-360 px-6 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-black text-white">
          Discover Games
        </h1>
        <p className="mt-3 text-gray-400">
          Explore thousands of games powered by RAWG.
        </p>
      </div>

      <div className="mb-8 flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#151518] p-5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <SlidersHorizontal size={20} className="text-red-500" />

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-lg border border-white/10 bg-[#0b0b0d] px-4 py-3 text-sm text-white outline-none focus:border-red-500"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === "All" ? "All Categories" : category}
              </option>
            ))}
          </select>
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="rounded-lg border border-white/10 bg-[#0b0b0d] px-4 py-3 text-sm text-white outline-none focus:border-red-500"
        >
          <option value="default">Default Sorting</option>
          <option value="rating-high">Highest Rated</option>
          <option value="rating-low">Lowest Rated</option>
          <option value="name-asc">Name: A to Z</option>
          <option value="name-desc">Name: Z to A</option>
        </select>
      </div>

      {loading ? (
        <p className="py-20 text-center text-gray-400">
          Loading games...
        </p>
      ) : error ? (
        <p className="py-20 text-center text-red-400">
          {error}
        </p>
      ) : games.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <SearchX size={60} className="mb-5 text-gray-600" />
          <h2 className="text-2xl font-bold text-white">
            No Games Found
          </h2>
          <p className="mt-2 text-gray-400">
            Try changing your search or filters.
          </p>
        </div>
      ) : (
        <>
          <p className="mb-6 text-sm text-gray-400">
            {totalGames.toLocaleString()} Games Found
            {" · "}Page {page}
          </p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {games.map((game) => (
              <GameCard key={game.id} {...game} />
            ))}
          </div>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              disabled={page === 1}
              onClick={() =>
                setPagination({
                  key: paginationKey,
                  page: page - 1,
                })
              }
              className="rounded-lg border border-white/10 px-5 py-3 text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <span className="text-gray-400">
              {page}
            </span>

            <button
              disabled={page * 20 >= totalGames}
              onClick={() =>
                setPagination({
                  key: paginationKey,
                  page: page + 1,
                })
              }
              className="rounded-lg bg-red-600 px-5 py-3 text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </>
      )}
    </main>
  );
};

export default Discover;