

import { useState } from "react";
import { useAuth } from "../components/context/AuthContext";
import { LogOut, User } from "lucide-react";

export default function Header() {
  const { currentUser, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-blue-600 text-white px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo / Title */}
        <h1 className="text-2xl font-semibold tracking-wide">
          Employee Management
        </h1>

        {/* User Menu */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2 bg-blue-700 px-4 py-2 rounded-full hover:bg-blue-800 transition"
          >
            <User size={18} />
            <span className="font-medium">{currentUser?.name}</span>
          </button>

          {/* Dropdown */}
          {open && (
            <div className="absolute right-0 mt-2 w-40 bg-white text-gray-800 rounded-lg shadow-lg overflow-hidden">
              <button
                onClick={logout}
                className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-100 text-left text-gray-600"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
