


import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import EmployeeProfileForm from "../Employee/EmployeeForm";

export default function SignupWrapper() {
  const [signupSuccessful, setSignupSuccessful] = useState(false);

  return (
    <div>
      {signupSuccessful ? (
        // Agar signup successful, EmployeeProfileForm dikhayen
        <EmployeeProfileForm />
      ) : (
        // Otherwise, Signup form
        <SignupForm onSuccess={() => setSignupSuccessful(true)} />
      )}
    </div>
  );
}

// Separate SignupForm for clarity
function SignupForm({ onSuccess }) {
  const { signup } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();
    const result = signup(email, password);

    if (result.error) {
      setError(result.error);
    } else {
      onSuccess(); // Show EmployeeProfileForm
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-blue-300 flex justify-center items-center p-4">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl fade-in">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Create Your Account
        </h2>

        {error && (
          <p className="text-red-600 bg-red-100 text-sm text-center p-2 rounded mb-3">{error}</p>
        )}

        <form className="space-y-4" onSubmit={handleSignup}>
          <div>
            <label className="font-medium text-gray-700">Email</label>
            <input
              type="email"
              placeholder="example@gmail.com"
              className="mt-1 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="font-medium text-gray-700">Password</label>
            <input
              type="password"
              placeholder="Create password"
              className="mt-1 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
            Sign Up
          </button>
          <p>signupSuccessful</p>
        </form>

        <p className="text-center text-gray-600 text-sm mt-5">
          Already have an account?{" "}
          <Link to="/Login" className="text-blue-600 hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
}
