import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored user data on mount
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    // Check for registered users list
    const registeredUsers = localStorage.getItem("registeredUsers");
    if (!registeredUsers) {
      // Initialize with demo user for testing
      const demoUsers = [
        {
          id: 1,
          name: "John Doe",
          email: "demo@hotelbarahi.com",
          password: "demo123",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
          createdAt: new Date().toISOString(),
        },
      ];
      localStorage.setItem("registeredUsers", JSON.stringify(demoUsers));
    }

    setLoading(false);
  }, []);

  const login = (email, password) => {
    const registeredUsers = JSON.parse(
      localStorage.getItem("registeredUsers") || "[]",
    );

    // Find user by email
    const foundUser = registeredUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase(),
    );

    if (!foundUser) {
      throw new Error("No account found with this email address");
    }

    if (foundUser.password !== password) {
      throw new Error("Incorrect password");
    }

    // Create session user (without password)
    const sessionUser = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
      avatar:
        foundUser.avatar ||
        `https://api.dicebear.com/7.x/avataaars/svg?seed=${foundUser.name}`,
    };

    setUser(sessionUser);
    localStorage.setItem("user", JSON.stringify(sessionUser));
    return sessionUser;
  };

  const register = (userData) => {
    const registeredUsers = JSON.parse(
      localStorage.getItem("registeredUsers") || "[]",
    );

    // Check if email already exists
    const existingUser = registeredUsers.find(
      (u) => u.email.toLowerCase() === userData.email.toLowerCase(),
    );

    if (existingUser) {
      throw new Error("An account with this email already exists");
    }

    // Create new user
    const newUser = {
      id: Date.now(),
      name: userData.name,
      email: userData.email,
      password: userData.password,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.name}`,
      createdAt: new Date().toISOString(),
    };

    // Save to registered users
    registeredUsers.push(newUser);
    localStorage.setItem("registeredUsers", JSON.stringify(registeredUsers));

    // Create session (without password)
    const sessionUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      avatar: newUser.avatar,
    };

    setUser(sessionUser);
    localStorage.setItem("user", JSON.stringify(sessionUser));
    return sessionUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
