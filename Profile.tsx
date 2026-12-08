import { useState } from "react";

import {
  UserRound,
  Mail,
  ShieldCheck,
  CalendarDays,
  Pencil,
  Save,
  X,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";
import { updateProfile } from "firebase/auth";

const Profile = () => {
  const { user, loading } = useAuth();

  const [editing, setEditing] = useState(false);
  const [username, setUsername] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center text-gray-400">
        Loading profile...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/signin" replace />;
  }

  const startEditing = () => {
    setUsername(user.displayName || "");
    setMessage("");
    setEditing(true);
  };

  const handleSave = async () => {
    const trimmedUsername = username.trim();

    if (!trimmedUsername) {
      setMessage("Username cannot be empty.");
      return;
    }

    if (trimmedUsername.length > 30) {
      setMessage("Username must be 30 characters or less.");
      return;
    }

    setSaving(true);
    setMessage("");

    try {
      await updateProfile(user, {
        displayName: trimmedUsername,
      });

      setEditing(false);
      setMessage("Username updated successfully!");
    } catch (error) {
      console.error("Username update failed:", error);
      setMessage("Failed to update username. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">

      <div className="mb-10">
        <h1 className="text-3xl font-black text-white">
          My Profile
        </h1>
        <p className="mt-2 text-gray-400">
          Manage your GameVault account.
        </p>
      </div>

      {/* Profile Header */}
      <div className="rounded-2xl border border-white/10 bg-[#151518] p-8">

        <div className="flex flex-col items-center gap-5 sm:flex-row">

          {user.photoURL ? (
            <img
              src={user.photoURL}
              alt="Profile"
              className="h-24 w-24 rounded-full border-4 border-red-600 object-cover"
            />
          ) : (
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-red-600">
              <UserRound size={42} />
            </div>
          )}

          <div className="text-center sm:text-left">
            <h2 className="text-2xl font-bold text-white">
              {user.displayName || "Gamer"}
            </h2>

            <p className="mt-1 text-gray-400">
              {user.email}
            </p>

            <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-400">
              <ShieldCheck size={14} />
              Verified Account
            </span>
          </div>

        </div>
      </div>

      {/* Account Information */}
      <div className="mt-8 rounded-2xl border border-white/10 bg-[#151518] p-8">

        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-xl font-bold text-white">
            Account Information
          </h3>

          {!editing && (
            <button
              onClick={startEditing}
              className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-red-500"
            >
              <Pencil size={16} />
              Edit Profile
            </button>
          )}
        </div>

        <div className="space-y-6">

          {/* Username */}
          <div className="flex items-center gap-4">
            <UserRound className="text-red-500" size={22} />

            <div className="flex-1">
              <p className="text-xs text-gray-500">
                Username
              </p>

              {editing ? (
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  maxLength={30}
                  placeholder="Enter username"
                  className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white outline-none focus:border-red-500"
                />
              ) : (
                <p className="font-semibold text-white">
                  {user.displayName || "Not set"}
                </p>
              )}
            </div>
          </div>

          {/* Email */}
          <div className="flex items-center gap-4">
            <Mail className="text-red-500" size={22} />

            <div>
              <p className="text-xs text-gray-500">
                Email Address
              </p>
              <p className="font-semibold text-white">
                {user.email || "Not available"}
              </p>
            </div>
          </div>

          {/* Account Created */}
          <div className="flex items-center gap-4">
            <CalendarDays className="text-red-500" size={22} />

            <div>
              <p className="text-xs text-gray-500">
                Account Created
              </p>
              <p className="font-semibold text-white">
                {user.metadata.creationTime
                  ? new Date(user.metadata.creationTime).toLocaleDateString()
                  : "Not available"}
              </p>
            </div>
          </div>

          {/* User ID */}
          <div className="border-t border-white/10 pt-5">
            <p className="text-xs text-gray-500">
              User ID
            </p>
            <p className="mt-2 break-all font-mono text-sm text-gray-300">
              {user.uid}
            </p>
          </div>

        </div>

        {/* Edit Actions */}
        {editing && (
          <div className="mt-6 flex flex-wrap gap-3">

            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-500 disabled:opacity-50"
            >
              <Save size={16} />
              {saving ? "Saving..." : "Save Changes"}
            </button>

            <button
              onClick={() => {
                setEditing(false);
                setMessage("");
              }}
              disabled={saving}
              className="flex items-center gap-2 rounded-xl bg-white/10 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/20"
            >
              <X size={16} />
              Cancel
            </button>

          </div>
        )}

        {message && (
          <p className="mt-5 text-sm text-gray-300" role="status">
            {message}
          </p>
        )}

      </div>

    </main>
  );
};

export default Profile;