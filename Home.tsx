import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Gamepad2,
  Flame,
  Trophy,
  Sparkles,
} from "lucide-react";
import GameCard from "../components/GameCard";
import { fetchGames } from "../services/rawg";
import { mapRAWGGame, type Game } from "../data/games";

const Home = () => {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadGames = async () => {
      try {
        const response = await fetchGames({ pageSize: 8 });

        if (active) {
          setGames(response.results.map(mapRAWGGame));
        }
      } catch {
        if (active) {
          setError("Unable to load games. Please try again later.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadGames();

    return () => {
      active = false;
    };
  }, []);

  const categories = [
    "Action",
    "Adventure",
    "Racing",
    "RPG",
    "FPS",
    "Open World",
  ];


  const featuredGames = [...games]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

<section className="mt-16">
  <div className="mb-8">
    <div className="flex items-center gap-2 text-red-500">
      <Trophy size={20} />
      <span className="text-sm font-bold uppercase tracking-widest">
        Editor's Choice
      </span>
    </div>

    <h2 className="mt-2 text-3xl font-black text-white">
      Featured Games
    </h2>

    <p className="mt-2 text-gray-400">
      Discover our highest-rated games.
    </p>
  </div>

  {!loading && !error && (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {featuredGames.map((game) => (
        <GameCard key={game.id} {...game} />
      ))}
    </div>
  )}
</section>


  const popularGames = games.filter(
    (game) => !featuredGames.some(
      (featured) => featured.id === game.id
    )
  );


  return (
    <main className="mx-auto max-w-360 px-6 py-10">

      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-[#251015] via-[#151518] to-[#0b0b0d] px-8 py-20 md:px-16">

        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-400">
            <Sparkles size={16} />
            YOUR ULTIMATE GAMING DESTINATION
          </span>

          <h1 className="mt-7 text-5xl font-black leading-tight text-white md:text-7xl">
            Discover Your
            <span className="block text-red-500">
              Next Adventure.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-400">
            Explore thousands of games, discover new adventures,
            and build your ultimate gaming collection.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/discover"
              className="inline-flex items-center gap-3 rounded-xl bg-red-600 px-7 py-4 font-bold text-white transition hover:bg-red-500"
            >
              Explore Games
              <ArrowRight size={20} />
            </Link>

            <Link
              to="/categories"
              className="inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-7 py-4 font-bold text-white transition hover:bg-white/10"
            >
              Browse Categories
            </Link>
          </div>
        </div>

        <Gamepad2
          className="absolute -right-10 bottom-0 hidden text-white/4 md:block"
          size={340}
        />
      </section>

      <section className="mt-16">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-red-500">
              <Flame size={20} />
              <span className="text-sm font-bold uppercase tracking-widest">
                Trending
              </span>
            </div>

            <h2 className="mt-2 text-3xl font-black text-white">
              Popular Games
            </h2>
          </div>

          <Link
            to="/discover"
            className="flex items-center gap-2 text-sm font-bold text-gray-400 transition hover:text-red-500"
          >
            View All
            <ArrowRight size={18} />
          </Link>
        </div>

        {loading ? (
          <p className="py-20 text-center text-gray-400">
            Loading games...
          </p>
        ) : error ? (
          <p className="py-20 text-center text-red-400">
            {error}
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {popularGames.map((game) => (
          <GameCard key={game.id} {...game} />
        ))}
          </div>
        )}
      </section>

      <section className="mt-20">
        <div className="mb-8 flex items-center gap-3">
          <Trophy className="text-red-500" size={24} />
          <h2 className="text-3xl font-black text-white">
            Explore Categories
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category}
              to={`/categories/${encodeURIComponent(category)}`}
              className="group rounded-2xl border border-white/10 bg-[#151518] p-6 transition hover:-translate-y-1 hover:border-red-500/50"
            >
              <h3 className="text-xl font-bold text-white transition group-hover:text-red-500">
                {category}
              </h3>

              <p className="mt-2 text-sm text-gray-400">
                Explore {category} games
              </p>

              <ArrowRight
                className="mt-5 text-red-500 transition group-hover:translate-x-2"
                size={20}
              />
            </Link>
          ))}
        </div>
      </section>

    </main>
  );
};

export default Home;