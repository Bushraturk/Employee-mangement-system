

import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  // User inputs
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Error state
  const [error, setError] = useState("");

  // Handle Login Logic
  const handleSubmit = (e) => {
    e.preventDefault();

    const user = login(email, password);

    if (!user) {
      setError("Invalid email or password");
      return;
    }

    // SUCCESS → Redirect to Dashboard
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-5
      bg-gradient-to-br from-blue-50 via-blue-100 to-blue-300">

      {/* Card Container */}
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-2xl animate-fadeIn">

        {/* Heading */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Welcome Back 👋
        </h2>

        {/* Error Box */}
        {error && (
          <div className="bg-red-100 text-red-700 text-center py-2 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email Field */}
          <div>
            <label className="text-sm font-semibold text-gray-700">Email</label>
            <input
              type="email"
              placeholder="example@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full px-4 py-3 border rounded-lg text-gray-800 
              focus:ring-2 focus:ring-blue-500 outline-none transition bg-gray-50"
            />
          </div>

          {/* Password Field */}
          <div>
            <label className="text-sm font-semibold text-gray-700">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full px-4 py-3 border rounded-lg text-gray-800 
              focus:ring-2 focus:ring-blue-500 outline-none transition bg-gray-50"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold 
            hover:bg-blue-700 transition shadow-sm"
          >
            Login
          </button>
        </form>

        {/* Signup Link */}
        <p className="text-center text-gray-700 text-sm mt-6">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="text-blue-600 font-semibold hover:underline"
          >
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
}
