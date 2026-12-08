import { useEffect, useState } from "react";
import { fetchGames, type RAWGGame } from "../services/rawg";

const GameTest = () => {
  const [games, setGames] = useState<RAWGGame[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadGames = async () => {
      try {
        const data = await fetchGames({ page: 1, pageSize: 20 });
        setGames(data.results);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    loadGames();
  }, []);

  if (loading) return <p className="p-8 text-white">Loading games...</p>;

  if (error) return <p className="p-8 text-red-400">{error}</p>;

  return (
    <main className="min-h-screen bg-[#0b0b0d] p-8 text-white">
      <h1 className="mb-6 text-3xl font-bold">
        RAWG API Test ({games.length} Games)
      </h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {games.map((game) => (
          <div key={game.id} className="overflow-hidden rounded-xl bg-[#151518]">
            {game.background_image && (
              <img
                src={game.background_image}
                alt={game.name}
                className="h-40 w-full object-cover"
              />
            )}

            <div className="p-4">
              <h2 className="font-bold">{game.name}</h2>
              <p className="mt-2 text-sm text-yellow-400">
                Rating: {game.rating || "N/A"}
              </p>
              <p className="mt-1 text-sm text-gray-400">
                Released: {game.released || "Unknown"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default GameTest;