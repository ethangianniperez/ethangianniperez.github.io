import { useState } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";

const RegisterPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL || "http://localhost:5001/api"}/auth/register`,
        { username, password }
      );

      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to create account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-blue-900 text-white p-6 text-center">
        <h1 className="text-3xl font-bold">Task Manager</h1>

        <Link to="/" className="inline-block mt-4 underline">
          Return Home
        </Link>
      </header>

      <main className="max-w-md mx-auto px-6 py-12">
        <div className="bg-white p-8 rounded-xl shadow-md">
          <h2 className="text-2xl font-bold text-blue-900 mb-6">
            Create Account
          </h2>

          {error && (
            <p role="alert" className="bg-red-100 text-red-800 p-3 rounded mb-4">
              {error}
            </p>
          )}

          <form onSubmit={handleRegister}>
            <label htmlFor="username" className="block font-semibold mb-2">
              Username
            </label>

            <input
              id="username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border border-slate-400 rounded-lg p-3 mb-4 bg-white"
              required
            />

            <label htmlFor="password" className="block font-semibold mb-2">
              Password
            </label>

            <p className="text-sm text-slate-600 mb-2">
              Use at least 8 characters.
            </p>

            <input
              id="password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-slate-400 rounded-lg p-3 mb-4 bg-white"
              minLength={8}
              required
            />

            <label htmlFor="confirmPassword" className="block font-semibold mb-2">
              Confirm Password
            </label>

            <input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border border-slate-400 rounded-lg p-3 mb-6 bg-white"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-900 text-white p-3 rounded-lg hover:bg-blue-800 disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <p className="text-center mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-900 underline">
              Login
            </Link>
          </p>
        </div>
      </main>

      <footer className="text-center text-slate-600 p-6">
        Task Manager | WEB215 MERN Project
      </footer>
    </div>
  );
};

export default RegisterPage;