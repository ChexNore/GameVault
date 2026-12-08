import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Discover from "./pages/Discover";
import Categories from "./pages/Categories";
import CategoryDetails from "./pages/CategoryDetails";
import Wishlist from "./pages/Wishlist";
import GameDetails from "./pages/GameDetails";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Dashboard from "./pages/Dashboard";
import GameTest from "./pages/GameTest";
import Profile from "./pages/Profile";
import CloudinaryTest from "./pages/CloudinaryTest";

import { WishlistProvider } from "./context/WishlistContext";
import { SearchProvider } from "./context/SearchContext";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SearchProvider>
          <WishlistProvider>
            <div className="min-h-screen bg-[#0b0b0d] text-white">
              <Navbar />

              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/discover" element={<Discover />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/categories/:category" element={<CategoryDetails />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/game/:id" element={<GameDetails />} />
                <Route path="/signin" element={<SignIn />} />
                <Route path="/signup" element={<SignUp />} />
                <Route path="/game-test" element={<GameTest />} />
                <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/cloudinary-test" element={<CloudinaryTest />} />
                </Route>
              </Routes>
            </div>
          </WishlistProvider>
        </SearchProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;