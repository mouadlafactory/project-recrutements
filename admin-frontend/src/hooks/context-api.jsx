import { createContext, useContext, useState, useEffect } from "react";
import api from "../config/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  console.log("test");
  useEffect(() => {
    console.log("test2");
    const fetchUser = async () => {
      await fetchCurrentUser();
    };
    fetchUser();
  }, [isAuthenticated]);

  const fetchCurrentUser = async () => {
    try {
      const response = await api.get("/api/auth/me");
      setUser(response.data.user);
      setIsAdmin(response.data.user.role === "admin");
      setIsAuthenticated(true);
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching current user:", error);
      setUser(null);
      setIsAdmin(false);
      setIsAuthenticated(false);
      setIsLoading(false);
    }
  }

  if (isLoading) {
    return <div className="flex justify-center items-center min-h-screen">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>;
  }
  return (
    <AuthContext.Provider
      value={{
        currentUser: user,
        isAdmin,
        isAuthenticated,
        setIsAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useBawabaLstore = () => {
  return useContext(AuthContext);
};
