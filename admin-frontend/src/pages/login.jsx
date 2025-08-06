import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../config/api";
import { useBawabaLstore } from "../hooks/context-api.jsx";

export default function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const { setIsAuthenticated } = useBawabaLstore();
  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      const formData = new FormData(e.target);
      const data = {
        email: formData.get("email"),
        password: formData.get("password"),
      };

      const response = await api.post("/api/auth/login", data);
      console.log("Response:", response); // Debug log

      if (response.status === 200) {
        setSuccess("Login successful");
        setIsAuthenticated(true);
        setTimeout(() => {
          navigate("/");
        }, 500);

        setError(null);
      } else {
        throw new Error(response.data?.message || "Invalid email or password");
      }
    } catch (error) {
      console.error("Login error:", error);
      if (error.response) {
        // The request was made and the server responded with a status code
        // that falls out of the range of 2xx
        console.error("Error response:", error.response.data);
        setError(error.response.data?.message || "Authentication failed");
      } else if (error.request) {
        // The request was made but no response was received
        console.error("Error request:", error.request);
        setError("No response from server. Please try again.");
      } else {
        // Something happened in setting up the request that triggered an Error
        console.error("Error message:", error.message);
        setError(error.message || "An error occurred during login");
      }
    }
  };
  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-r from-indigo-400 to-indigo-700">
      <div className="flex flex-col bg-white p-3 rounded-lg shadow-md w-full max-w-[500px]">
        <h2 className="text-xl font-bold mb-4 text-center">Login form</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter your email"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter your password"
            />
          </div>
          <button
            type="submit"
            className="mb-4 bg-gradient-to-r from-indigo-500 to-indigo-700 hover:from-indigo-700 hover:to-indigo-500 text-white rounded-md p-2"
          >
            Login
          </button>
          {error ? (
            <p className="text-red-500 rounded-md p-2 border border-red-200 bg-red-50 mt-2">
              {error}
            </p>
          ) : null}
          {success ? (
            <p className="text-green-500 rounded-md p-2 border border-green-200 bg-green-50 mt-2">
              {success}
            </p>
          ) : null}
        </form>
      </div>
    </div>
  );
}
