


import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function EmployeeProfileForm() {
  const { completeProfile } = useAuth();
  const navigate = useNavigate();


  const [form, setForm] = useState({
    name: "",
    department: "",
    role: "",
    contact: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const saveProfile = (e) => {
    e.preventDefault();
    completeProfile(form);
    navigate("/employee");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-100 to-green-300 flex justify-center items-center p-4">

      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl fade-in">

        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Complete Your Profile
        </h2>

        <form className="space-y-4" onSubmit={saveProfile}>
          
          <input
            name="name"
            placeholder="Full Name"
            className="w-full p-3 border rounded-lg"
            onChange={handleChange}
            required
          />

          <input
            name="department"
            placeholder="Department"
            className="w-full p-3 border rounded-lg"
            onChange={handleChange}
            required
          />

          <select
            name="role"
            className="w-full p-3 border rounded-lg"
            onChange={handleChange}
            required
          >
            <option value="">Select Role</option>
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Contractor</option>
          </select>

          <input
            name="contact"
            placeholder="Contact Number"
            className="w-full p-3 border rounded-lg"
            onChange={handleChange}
            required
          />

          <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition">
            Save Profile
          </button>
        </form>
      </div>
    </div>
  );
}
