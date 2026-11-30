import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";

const DashboardPage = () => {
  const [username, setUsername] = useState("");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const loadDashboard = async () => {
      const token = sessionStorage.getItem("token");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      const apiURL =
        import.meta.env.VITE_API_URL || "http://localhost:5001/api";

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      try {
        const response = await axios.get(
          `${apiURL}/dashboard`,
          config
        );

        setUsername(response.data.username);

        const tasksResponse = await axios.get(
          `${apiURL}/tasks`,
          config
        );

        setTasks(tasksResponse.data);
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

    loadDashboard();
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("username");
    navigate("/login", { replace: true });
  };

  if (loading) {
    return (
      <main className="text-center p-12">
        <p role="status">Loading your tasks...</p>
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
              View and manage your assigned tasks below.
            </p>

            <section className="bg-white p-8 rounded-xl shadow-md">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                My Tasks ({tasks.length})
              </h3>

              {tasks.length === 0 ? (
                <p className="text-slate-700">
                  You do not have any assigned tasks yet.
                </p>
              ) : (
                <ul className="space-y-4">
                  {tasks.map((task) => (
                    <li
                      key={task._id}
                      className="border border-slate-300 rounded-lg p-5 bg-slate-50"
                    >
                      <div className="flex flex-wrap justify-between items-center gap-3 mb-2">
                        <h4 className="text-xl font-bold text-blue-900">
                          {task.title}
                        </h4>

                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            task.completed
                              ? "bg-green-100 text-green-800"
                              : "bg-amber-100 text-amber-900"
                          }`}
                        >
                          {task.completed ? "Complete" : "Incomplete"}
                        </span>
                      </div>

                      <p className="text-slate-700">
                        {task.description}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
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