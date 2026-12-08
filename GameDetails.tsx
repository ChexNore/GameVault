import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Star,
  Calendar,
  Code,
  Monitor,
} from "lucide-react";

import { fetchGameDetails } from "../services/rawg";
import { mapRAWGGame, type Game } from "../data/games";

const GameDetails = () => {
  const { id } = useParams();

  const [game, setGame] = useState<Game | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadGame = async () => {
      if (!id || !/^\d+$/.test(id)) {
        setError("Invalid game ID.");
        setLoading(false);
        return;
      }

      setLoading(true);
      setError("");

      try {
        const response = await fetchGameDetails(Number(id));

        if (active) {
          setGame(mapRAWGGame(response));
        }
      } catch {
        if (active) {
          setError("Failed to load game details.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadGame();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <main className="py-24 text-center text-gray-400">
        Loading game details...
      </main>
    );
  }

  if (error || !game) {
    return (
      <main className="mx-auto max-w-360 px-6 py-20 text-center">
        <h1 className="text-3xl font-black text-white">
          {error || "Game Not Found"}
        </h1>

        <Link
          to="/discover"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-white transition hover:bg-red-700"
        >
          <ArrowLeft size={18} />
          Back to Discover
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-360 px-6 py-12">
      <Link
        to="/discover"
        className="mb-8 inline-flex items-center gap-2 text-gray-400 transition hover:text-white"
      >
        <ArrowLeft size={18} />
        Back to Discover
      </Link>

      <div className="grid gap-10 md:grid-cols-2">
        <div>
          {game.image ? (
            <img
              src={game.image}
              alt={game.title}
              className="w-full rounded-2xl border border-white/10 object-cover shadow-2xl"
            />
          ) : (
            <div className="flex h-64 items-center justify-center rounded-2xl bg-[#151518] text-gray-500">
              No Image Available
            </div>
          )}
        </div>

        <div>
          <span className="text-sm font-bold uppercase tracking-wider text-red-500">
            {game.category}
          </span>

          <h1 className="mt-3 text-4xl font-black text-white md:text-5xl">
            {game.title}
          </h1>

          <div className="mt-5 flex items-center gap-2 text-yellow-400">
            <Star size={22} fill="currentColor" />
            <span className="text-xl font-bold">
              {game.rating.toFixed(1)}/5
            </span>
          </div>

          <p className="mt-8 text-base leading-8 text-gray-400">
            {game.description || "No description available."}
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-[#151518] p-5">
              <div className="flex items-center gap-2 text-red-500">
                <Calendar size={18} />
                <span className="text-sm font-semibold">
                  Release Date
                </span>
              </div>

              <p className="mt-3 text-lg font-bold text-white">
                {game.releaseDate}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#151518] p-5">
              <div className="flex items-center gap-2 text-red-500">
                <Code size={18} />
                <span className="text-sm font-semibold">
                  Developer
                </span>
              </div>

              <p className="mt-3 text-lg font-bold text-white">
                {game.developer}
              </p>
            </div>
          </div>

          <div className="mt-8">
            <div className="mb-4 flex items-center gap-2 text-red-500">
              <Monitor size={20} />
              <h2 className="text-lg font-bold text-white">
                Available Platforms
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              {game.platforms.length > 0 ? (
                game.platforms.map((platform) => (
                  <span
                    key={platform}
                    className="rounded-lg border border-white/10 bg-[#151518] px-4 py-2 text-sm font-semibold text-gray-300"
                  >
                    {platform}
                  </span>
                ))
              ) : (
                <span className="text-gray-500">
                  No platforms available.
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default GameDetails;