import {
  Gamepad2,
  Home,
  Compass,
  Grid2X2,
  Heart,
  Search,
  UserRound,
  LogOut,
  LayoutDashboard,
  CircleUserRound,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useSearch } from "../context/SearchContext";
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

const Navbar = () => {
  const { searchQuery, setSearchQuery } = useSearch();
  const { user, loading } = useAuth();

  const avatarLetter =
    user?.displayName?.trim()?.charAt(0).toUpperCase() ||
    user?.email?.trim()?.charAt(0).toUpperCase() ||
    "G";

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 text-sm font-semibold transition ${
      isActive ? "text-red-500" : "text-gray-400 hover:text-white"
    }`;

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Sign out failed:", error);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0b0d]/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-360 items-center justify-between gap-6 px-6">

        {/* Logo */}
        <NavLink to="/" className="flex shrink-0 items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-600">
            <Gamepad2 size={24} className="text-white" />
          </div>

          <span className="text-xl font-black tracking-tight">
            GAME<span className="text-red-500">VAULT</span>
          </span>
        </NavLink>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 lg:flex">
          <NavLink to="/" end className={linkClass}>
            <Home size={17} />
            Home
          </NavLink>

          <NavLink to="/discover" className={linkClass}>
            <Compass size={17} />
            Discover
          </NavLink>

          <NavLink to="/categories" className={linkClass}>
            <Grid2X2 size={17} />
            Categories
          </NavLink>

          <NavLink to="/wishlist" className={linkClass}>
            <Heart size={17} />
            Wishlist
          </NavLink>

          {!loading && user && (
            <>
              <NavLink to="/dashboard" className={linkClass}>
                <LayoutDashboard size={17} />
                Dashboard
              </NavLink>

              <NavLink to="/profile" className={linkClass}>
                <CircleUserRound size={17} />
                Profile
              </NavLink>
            </>
          )}
        </div>

        {/* Search and Account */}
        <div className="flex items-center gap-3">

          {/* Search */}
          <div className="hidden items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 md:flex">
            <Search size={17} className="text-gray-500" />

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search games..."
              className="w-36 bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
            />
          </div>

          {/* Account */}
          {loading ? (
            <span className="text-sm text-gray-400">Loading...</span>
          ) : user ? (
            <div className="flex items-center gap-3">

              {/* Profile Avatar and User Details */}
              <NavLink
                to="/profile"
                className="flex items-center gap-2.5"
                title="View Profile"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-red-500/30 bg-red-600/20 text-lg font-bold text-red-400">
                  {avatarLetter}
                </div>

                <div className="hidden text-right sm:block">
                  <p className="text-sm font-bold text-white">
                    {user.displayName || "Gamer"}
                  </p>

                  <p className="max-w-40 truncate text-xs text-gray-400">
                    {user.email}
                  </p>
                </div>
              </NavLink>

              {/* Sign Out */}
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-600"
              >
                <LogOut size={17} />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          ) : (
            <NavLink
              to="/signin"
              className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold transition hover:bg-red-500"
            >
              <UserRound size={17} />
              <span className="hidden sm:inline">Sign In</span>
            </NavLink>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;