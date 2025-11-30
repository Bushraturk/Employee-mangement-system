


import { createContext, useState, useContext } from "react";
import { users, employees } from "../data/mockData";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);

  // Login function
  const login = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) setCurrentUser(user);
    return user;
  };

  // Logout function
  const logout = () => setCurrentUser(null);

  // Signup function
  const signup = (email, password) => {
    const exists = users.find(u => u.email === email);
    if (exists) return { error: "Email already registered" };

    const newUser = {
      id: users.length + 1,
      name: "", // Name will be set in profile form
      role: "employee",
      email,
      password,
    };

    users.push(newUser);   // Add to mock data
    setCurrentUser(newUser);
    return { success: true }; // Must return success
  };

  // Complete employee profile function
  const completeProfile = (profileData) => {
    if (!currentUser) return;
    const index = users.findIndex(u => u.id === currentUser.id);
    if (index !== -1) {
      users[index] = { ...users[index], ...profileData };
      employees.push({ id: currentUser.id, ...profileData });
      setCurrentUser(users[index]);
    }
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, logout, signup, completeProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook to use AuthContext
export const useAuth = () => useContext(AuthContext);
