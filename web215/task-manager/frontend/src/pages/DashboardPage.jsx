import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";

const DashboardPage = () => {
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const verifyLogin = async () => {
      const token = sessionStorage.getItem("token");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL || "http://localhost:5001/api"}/dashboard`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setUsername(response.data.username);
        setLoading(false);
      } catch (err) {
        if (err.response?.status === 401) {
          sessionStorage.removeItem("token");
          sessionStorage.removeItem("username");
          navigate("/login", { replace: true });
        } else {
          setError("Unable to load dashboard. Please try again.");
          setLoading(false);
        }
      }
    };

    verifyLogin();
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("username");
    navigate("/login", { replace: true });
  };

  if (loading) {
    return (
      <main className="text-center p-12">
        <p role="status">Verifying your login...</p>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-blue-900 text-white p-6">
        <h1 className="text-3xl font-bold text-center">
          Task Manager
        </h1>

        <nav className="flex justify-center items-center gap-6 mt-4">
          <Link to="/" className="underline">
            Home
          </Link>

          <Link to="/dashboard" className="underline">
            Dashboard
          </Link>

          <button
            onClick={handleLogout}
            className="bg-red-700 text-white px-4 py-2 rounded-lg hover:bg-red-800"
          >
            Logout
          </button>
        </nav>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {error ? (
          <p role="alert" className="bg-red-100 text-red-800 p-4 rounded">
            {error}
          </p>
        ) : (
          <>
            <h2 className="text-3xl font-bold text-blue-900 mb-4">
              Welcome, {username}!
            </h2>

            <p className="text-slate-700 mb-8">
              You have successfully logged into Task Manager.
            </p>

            <section className="bg-white p-8 rounded-xl shadow-md">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                My Tasks
              </h3>

              <p className="text-slate-700">
                Task management functionality is coming soon.
              </p>
            </section>
          </>
        )}
      </main>

      <footer className="text-center text-slate-600 p-6">
        Task Manager | WEB215 MERN Project
      </footer>
    </div>
  );
};

export default DashboardPage;