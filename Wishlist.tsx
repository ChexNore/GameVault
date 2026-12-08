import GameCard from "../components/GameCard";
import { useWishlist } from "../context/WishlistContext";
import { Heart } from "lucide-react";

const Wishlist = () => {
  const { wishlist } = useWishlist();

  return (
    <main className="mx-auto max-w-360 px-6 py-12">

      <div className="mb-10">
        <h1 className="flex items-center gap-3 text-4xl font-black text-white">
          My Wishlist
          <Heart className="text-red-500" fill="currentColor" />
        </h1>

        <p className="mt-3 text-gray-400">
          Your favorite games in one place.
        </p>
      </div>

      {wishlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <Heart size={60} className="mb-5 text-gray-600" />

          <h2 className="text-2xl font-bold text-white">
            Your Wishlist is Empty
          </h2>

          <p className="mt-2 text-gray-400">
            Add your favorite games from Discover.
          </p>
        </div>
      ) : (
        <>
          <p className="mb-6 text-sm text-gray-400">
            {wishlist.length} Saved Games
          </p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {wishlist.map((game) => (
              <GameCard
                key={game.id}
                {...game}
              />
            ))}
          </div>
        </>
      )}

    </main>
  );
};

export default Wishlist;