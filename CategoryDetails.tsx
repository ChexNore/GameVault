import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { fetchGames } from "../services/rawg";
import { mapRAWGGame, type Game } from "../data/games";
import GameCard from "../components/GameCard";

const CategoryDetails = () => {
  const { category } = useParams();

  const decodedCategory = decodeURIComponent(category || "");
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadGames = async () => {
      setLoading(true);
      setError("");

      const genre =
        decodedCategory.toLowerCase() === "fps"
          ? "shooter"
          : decodedCategory.toLowerCase().replaceAll(" ", "-");

      try {
        const response = await fetchGames({
          pageSize: 20,
          genres: genre,
        });

        if (active) {
          setGames(response.results.map(mapRAWGGame));
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Failed to load games."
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
  }, [decodedCategory]);

  return (
    <main className="mx-auto max-w-360 px-6 py-12">

      <Link
        to="/categories"
        className="mb-8 inline-flex items-center gap-2 text-gray-400 transition hover:text-white"
      >
        <ArrowLeft size={18} />
        Back to Categories
      </Link>

      <h1 className="text-4xl font-black text-white">
        {decodedCategory} Games
      </h1>

      <p className="mt-3 text-gray-400">
        Explore all games in the {decodedCategory} category.
      </p>

      {loading ? (
        <p className="mt-10 py-20 text-center text-gray-400">
          Loading games...
        </p>
      ) : error ? (
        <p className="mt-10 py-20 text-center text-red-400">
          {error}
        </p>
      ) : games.length > 0 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {games.map((game) => (
            <GameCard key={game.id} {...game} />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-2xl border border-white/10 bg-[#151518] p-10 text-center">
          <h2 className="text-2xl font-bold text-white">
            No Games Found
          </h2>

          <p className="mt-3 text-gray-400">
            There are currently no games in this category.
          </p>
        </div>
      )}

    </main>
  );
};

export default CategoryDetails;