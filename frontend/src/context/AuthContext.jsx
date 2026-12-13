import { createContext, useContext, useState, useEffect } from "react";
import api from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch current user details whenever token changes
  useEffect(() => {
    let isMounted = true;

    async function loadUser() {
      if (!token) {
        if (isMounted) {
          setUser(null);
          setLoading(false);
        }
        return;
      }

      try {
        setLoading(true);
        const res = await api.get("/auth/me");
        if (isMounted && res.data.success) {
          setUser(res.data.user);
        }
      } catch (err) {
        console.error("Failed to load user profile:", err.response?.data?.message || err.message);
        if (isMounted) {
          localStorage.removeItem("token");
          setToken("");
          setUser(null);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadUser();

    // Listen for custom logout events dispatched by api interceptor
    const handleLogoutEvent = () => {
      setToken("");
      setUser(null);
    };
    window.addEventListener("auth:logout", handleLogoutEvent);

    return () => {
      isMounted = false;
      window.removeEventListener("auth:logout", handleLogoutEvent);
    };
  }, [token]);

  // Login
  const login = async (email, password) => {
    setError(null);
    try {
      const res = await api.post("/auth/login", { email, password });
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        setToken(res.data.token);
        setUser(res.data.user);
        return { success: true, user: res.data.user };
      }
      return { success: false, message: "No token returned." };
    } catch (err) {
      const msg = err.response?.data?.message || "Login failed. Please check credentials.";
      setError(msg);
      return { success: false, message: msg };
    }
  };

  // Register
  const register = async (userData) => {
    setError(null);
    try {
      const res = await api.post("/auth/register", userData);
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        setToken(res.data.token);
        setUser(res.data.user);
        return { success: true, user: res.data.user };
      }
      return { success: true, message: res.data.message };
    } catch (err) {
      const msg = err.response?.data?.message || "Registration failed.";
      setError(msg);
      return { success: false, message: msg };
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setUser(null);
  };

  // Update profile
  const updateProfile = async (updates) => {
    try {
      const res = await api.put("/auth/profile", updates);
      if (res.data.success) {
        setUser(res.data.user);
        return { success: true, user: res.data.user };
      }
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Update failed." };
    }
  };

  // Upload Profile Resume
  const uploadResume = async (file) => {
    try {
      const formData = new FormData();
      formData.append("resume", file);
      const res = await api.post("/auth/upload-resume", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      if (res.data.success) {
        setUser(res.data.user);
        return { success: true, resumeUrl: res.data.resumeUrl };
      }
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Upload failed." };
    }
  };

  const isJobSeeker = user?.role === "jobseeker";
  const isRecruiter = user?.role === "recruiter";
  const isAdmin = user?.role === "admin";

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        error,
        login,
        register,
        logout,
        updateProfile,
        uploadResume,
        isJobSeeker,
        isRecruiter,
        isAdmin,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
