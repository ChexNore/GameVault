import { Star, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import type { Game } from "../data/games";

type GameCardProps = Game;

const GameCard = ({
  id,
  title,
  image,
  rating,
  category,
  description,
  releaseDate,
  developer,
  platforms,
}: GameCardProps) => {
  const { toggleWishlist, isInWishlist } = useWishlist();

  const saved = isInWishlist(id);

  const handleWishlist = () => {
    toggleWishlist({
      id,
      title,
      image,
      rating,
      category,
      description,
      releaseDate,
      developer,
      platforms,
    });
  };

  return (
    <div className="group overflow-hidden rounded-2xl border border-white/10 bg-[#151518] transition duration-300 hover:-translate-y-1 hover:border-red-500/50">
      <div className="relative h-52 overflow-hidden">
        <Link to={`/game/${id}`}>
          {image ? (
            <img
              src={image}
              alt={title}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-[#222] text-gray-500">
              No Image Available
            </div>
          )}
        </Link>

        <button
          type="button"
          onClick={handleWishlist}
          aria-label={
            saved ? "Remove from wishlist" : "Add to wishlist"
          }
          aria-pressed={saved}
          className={`absolute right-3 top-3 z-10 rounded-full p-2 text-white shadow-lg backdrop-blur transition ${
            saved
              ? "bg-red-600"
              : "bg-black/60 hover:bg-red-600"
          }`}
        >
          <Heart
            size={18}
            fill={saved ? "currentColor" : "none"}
          />
        </button>
      </div>

      <div className="p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-semibold text-red-500">
            {category}
          </span>

          <span className="flex items-center gap-1 text-sm text-yellow-400">
            <Star size={14} fill="currentColor" />
            {rating.toFixed(1)}
          </span>
        </div>

        <Link to={`/game/${id}`}>
          <h3 className="text-lg font-bold text-white transition hover:text-red-500">
            {title}
          </h3>
        </Link>
      </div>
    </div>
  );
};

export default GameCard;