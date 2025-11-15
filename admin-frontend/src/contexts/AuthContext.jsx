// src/contexts/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";
import api from "../api/apiClient";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) {
      setUser(JSON.parse(saved));
    }
    setLoading(false); // ✅ đánh dấu đã load xong
  }, []);

  async function signin(username, password) {
    // eslint-disable-next-line no-useless-catch
    try {
      localStorage.removeItem("token");
      const response = await api.post("/api/auth/login", { username, password });

      const { username: name, role, token } = response.data;
      const userData = { username: name, role, token };

      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("token", token);
      setUser(userData);

      return userData;
    } catch (err) {
      throw err;
    }
  }

  function signout() {
    localStorage.clear();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, signin, signout }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}
