import { useState } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL || "http://localhost:5001/api"}/auth/login`,
        { username, password }
      );

      sessionStorage.setItem("token", response.data.token);
      sessionStorage.setItem("username", response.data.username);

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to log in. Please try again."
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
            Login
          </h2>

          {error && (
            <p role="alert" className="bg-red-100 text-red-800 p-3 rounded mb-4">
              {error}
            </p>
          )}

          <form onSubmit={handleLogin}>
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

            <input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-slate-400 rounded-lg p-3 mb-6 bg-white"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-900 text-white p-3 rounded-lg hover:bg-blue-800 disabled:opacity-50"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="text-center mt-6">
            Don't have an account?{" "}
            <Link to="/register" className="text-blue-900 underline">
              Create Account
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

export default LoginPage;