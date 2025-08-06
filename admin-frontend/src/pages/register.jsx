import { useState } from "react";
import api from "../config/api";

export default function Register() {
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      const formData = new FormData(e.target);
      const data = {
        firstName: formData.get("firstName"),
        lastName: formData.get("lastName"),
        email: formData.get("email"),
        password: formData.get("password"),
        confirmPassword: formData.get("confirmPassword"),
      };
      const response = await api.post("/api/auth/register", data);
      if (response.ok) {
        setSuccess("User registered successfully");
        setError(null);
      } else {
        setError("Error registering user");
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-r from-indigo-400 to-indigo-700">
      <div className="flex flex-col bg-white p-3 rounded-lg shadow-md w-full max-w-[500px]">
        <h2 className="text-xl font-bold mb-4 text-center">
          Registration form 1
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="name" className="text-sm font-medium">
                First Name
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter your first name"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="name" className="text-sm font-medium">
                Last Name
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter your last name"
              />
            </div>
          </div>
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
          <div className="flex flex-col gap-1">
            <label htmlFor="confirm-password" className="text-sm font-medium">
              Confirm Password
            </label>
            <input
              type="password"
              id="confirm-password"
              name="confirmPassword"
              className="border border-gray-300 rounded-md p-2"
              placeholder="Confirm your password"
            />
          </div>
          <button
            type="submit"
            className="mb-4 bg-gradient-to-r from-indigo-500 to-indigo-700 hover:from-indigo-700 hover:to-indigo-500 text-white rounded-md p-2"
          >
            Register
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
