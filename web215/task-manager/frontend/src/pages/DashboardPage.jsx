import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";

const DashboardPage = () => {
  const [username, setUsername] = useState("");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [completed, setCompleted] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const apiURL =
    import.meta.env.VITE_API_URL || "http://localhost:5001/api";

  useEffect(() => {
    const loadDashboard = async () => {
      const token = sessionStorage.getItem("token");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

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
  }, [navigate, apiURL]);

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("username");
    navigate("/login", { replace: true });
  };

  const getAuthConfig = () => {
    const token = sessionStorage.getItem("token");

    if (!token) {
      handleLogout();
      return null;
    }

    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  };

  const handleRequestError = (err, fallbackMessage) => {
    if (err.response?.status === 401) {
      handleLogout();
    } else {
      setFormError(
        err.response?.data?.message || fallbackMessage
      );
    }
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setCompleted(false);
    setEditingId(null);
  };

  const handleSaveTask = async (event) => {
    event.preventDefault();

    setFormError("");
    setSuccess("");

    if (!title.trim() || !description.trim()) {
      setFormError("Please enter a title and description.");
      return;
    }

    const config = getAuthConfig();

    if (!config) return;

    setSaving(true);

    try {
      if (editingId) {
        const response = await axios.put(
          `${apiURL}/tasks/${editingId}`,
          {
            title: title.trim(),
            description: description.trim(),
            completed,
          },
          config
        );

        setTasks((previousTasks) =>
          previousTasks.map((task) =>
            task._id === editingId ? response.data : task
          )
        );

        setSuccess("Task updated successfully!");
      } else {
        const response = await axios.post(
          `${apiURL}/tasks`,
          {
            title: title.trim(),
            description: description.trim(),
          },
          config
        );

        setTasks((previousTasks) => [
          response.data,
          ...previousTasks,
        ]);

        setSuccess("Task created successfully!");
      }

      resetForm();
    } catch (err) {
      handleRequestError(
        err,
        "Unable to save task. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEditTask = (task) => {
    setEditingId(task._id);
    setTitle(task.title);
    setDescription(task.description);
    setCompleted(task.completed);
    setFormError("");
    setSuccess("");

    document.getElementById("taskTitle")?.focus();

    document.getElementById("taskForm")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleCancelEdit = () => {
    resetForm();
    setFormError("");
    setSuccess("");
  };

  const handleToggleComplete = async (task) => {
    setFormError("");
    setSuccess("");

    const config = getAuthConfig();

    if (!config) return;

    setSaving(true);

    try {
      const response = await axios.put(
        `${apiURL}/tasks/${task._id}`,
        {
          title: task.title,
          description: task.description,
          completed: !task.completed,
        },
        config
      );

      setTasks((previousTasks) =>
        previousTasks.map((currentTask) =>
          currentTask._id === task._id
            ? response.data
            : currentTask
        )
      );

      if (editingId === task._id) {
        setCompleted(response.data.completed);
      }

      setSuccess(
        response.data.completed
          ? "Task marked as complete!"
          : "Task marked as incomplete!"
      );
    } catch (err) {
      handleRequestError(
        err,
        "Unable to update task status."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteTask = async (task) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${task.title}"?`
    );

    if (!confirmed) return;

    setFormError("");
    setSuccess("");

    const config = getAuthConfig();

    if (!config) return;

    setSaving(true);

    try {
      await axios.delete(
        `${apiURL}/tasks/${task._id}`,
        config
      );

      setTasks((previousTasks) =>
        previousTasks.filter(
          (currentTask) => currentTask._id !== task._id
        )
      );

      if (editingId === task._id) {
        resetForm();
      }

      setSuccess("Task deleted successfully!");
    } catch (err) {
      handleRequestError(
        err,
        "Unable to delete task. Please try again."
      );
    } finally {
      setSaving(false);
    }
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

        <nav className="flex flex-wrap justify-center items-center gap-6 mt-4">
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
          <p
            role="alert"
            className="bg-red-100 text-red-800 p-4 rounded"
          >
            {error}
          </p>
        ) : (
          <>
            <h2 className="text-3xl font-bold text-blue-900 mb-4">
              Welcome, {username}!
            </h2>

            <p className="text-slate-700 mb-8">
              Create, view, edit, and manage your assigned tasks below.
            </p>

            {formError && (
              <p
                role="alert"
                className="bg-red-100 text-red-800 p-4 rounded mb-4"
              >
                {formError}
              </p>
            )}

            {success && (
              <p
                role="status"
                className="bg-green-100 text-green-800 p-4 rounded mb-4"
              >
                {success}
              </p>
            )}

            <section
              id="taskForm"
              className="bg-white p-8 rounded-xl shadow-md mb-8"
            >
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                {editingId ? "Edit Task" : "Create a New Task"}
              </h3>

              <form
                onSubmit={handleSaveTask}
                className="space-y-4"
              >
                <div>
                  <label
                    htmlFor="taskTitle"
                    className="block font-semibold text-slate-800 mb-2"
                  >
                    Task Title
                  </label>

                  <input
                    id="taskTitle"
                    type="text"
                    value={title}
                    onChange={(event) =>
                      setTitle(event.target.value)
                    }
                    placeholder="Enter a task title"
                    className="w-full border border-slate-400 rounded-lg p-3 bg-white text-slate-900"
                    disabled={saving}
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="taskDescription"
                    className="block font-semibold text-slate-800 mb-2"
                  >
                    Task Description
                  </label>

                  <textarea
                    id="taskDescription"
                    value={description}
                    onChange={(event) =>
                      setDescription(event.target.value)
                    }
                    placeholder="Enter a task description"
                    rows={4}
                    className="w-full border border-slate-400 rounded-lg p-3 bg-white text-slate-900"
                    disabled={saving}
                    required
                  />
                </div>

                {editingId && (
                  <div className="flex items-center gap-3">
                    <input
                      id="taskCompleted"
                      type="checkbox"
                      checked={completed}
                      onChange={(event) =>
                        setCompleted(event.target.checked)
                      }
                      disabled={saving}
                      className="w-5 h-5"
                    />

                    <label
                      htmlFor="taskCompleted"
                      className="font-semibold text-slate-800"
                    >
                      Mark task as complete
                    </label>
                  </div>
                )}

                <div className="flex flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={saving}
                    className="bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 disabled:opacity-60"
                  >
                    {saving
                      ? "Processing..."
                      : editingId
                        ? "Save Changes"
                        : "Create Task"}
                  </button>

                  {editingId && (
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      disabled={saving}
                      className="bg-slate-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-slate-700 disabled:opacity-60"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
              </form>
            </section>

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
                          {task.completed
                            ? "Complete"
                            : "Incomplete"}
                        </span>
                      </div>

                      <p className="text-slate-700 whitespace-pre-wrap">
                        {task.description}
                      </p>

                      <div className="flex flex-wrap gap-3 mt-4">
                        <button
                          type="button"
                          onClick={() => handleEditTask(task)}
                          disabled={saving}
                          className="bg-blue-900 text-white px-4 py-2 rounded-lg hover:bg-blue-800 disabled:opacity-60"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleToggleComplete(task)
                          }
                          disabled={saving}
                          className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 disabled:opacity-60"
                        >
                          {task.completed
                            ? "Mark Incomplete"
                            : "Mark Complete"}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteTask(task)}
                          disabled={saving}
                          className="bg-red-700 text-white px-4 py-2 rounded-lg hover:bg-red-800 disabled:opacity-60"
                        >
                          Delete
                        </button>
                      </div>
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