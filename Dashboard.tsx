import { UserRound, Heart, Gamepad2, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut(auth);
    navigate("/signin");
  };

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">

      <div className="mb-10">
        <h1 className="text-4xl font-black">
          Welcome, <span className="text-red-500">
            {user?.displayName || "Gamer"}
          </span>
        </h1>

        <p className="mt-2 text-gray-400">
          Welcome to your GameVault dashboard.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <UserRound className="mb-4 text-red-500" size={30} />
          <h2 className="text-xl font-bold">My Profile</h2>
          <p className="mt-2 text-sm text-gray-400">
            {user?.email}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <Heart className="mb-4 text-red-500" size={30} />
          <h2 className="text-xl font-bold">My Wishlist</h2>
          <p className="mt-2 text-sm text-gray-400">
            Manage your favorite games.
          </p>
          <button
            onClick={() => navigate("/wishlist")}
            className="mt-4 text-sm font-bold text-red-500 hover:text-red-400"
          >
            View Wishlist →
          </button>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <Gamepad2 className="mb-4 text-red-500" size={30} />
          <h2 className="text-xl font-bold">Discover Games</h2>
          <p className="mt-2 text-sm text-gray-400">
            Explore your next favorite game.
          </p>
          <button
            onClick={() => navigate("/discover")}
            className="mt-4 text-sm font-bold text-red-500 hover:text-red-400"
          >
            Explore Games →
          </button>
        </div>

      </div>

      <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
        <h2 className="text-xl font-bold">Account Information</h2>

        <div className="mt-5 space-y-3 text-sm">
          <p>
            <span className="text-gray-400">Name:</span>{" "}
            {user?.displayName || "Not available"}
          </p>

          <p>
            <span className="text-gray-400">Email:</span>{" "}
            {user?.email}
          </p>

          <p>
            <span className="text-gray-400">Provider:</span>{" "}
            {user?.providerData[0]?.providerId || "Unknown"}
          </p>
        </div>
      </div>

      <button
        onClick={handleSignOut}
        className="mt-8 flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 font-bold transition hover:bg-red-500"
      >
        <LogOut size={18} />
        Sign Out
      </button>

    </main>
  );
};

export default Dashboard;