import { Link } from "react-router";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-blue-900 text-white p-6">
        <h1 className="text-3xl font-bold text-center">
          Task Manager
        </h1>

        <nav className="flex justify-center gap-6 mt-4">
          <Link to="/" className="underline hover:text-slate-200">
            Home
          </Link>

          <Link to="/login" className="underline hover:text-slate-200">
            Login
          </Link>

          <Link to="/register" className="underline hover:text-slate-200">
            Register
          </Link>
        </nav>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h2 className="text-4xl font-bold text-blue-900 mb-6">
          Welcome to Task Manager
        </h2>

        <p className="text-lg text-slate-700 mb-8">
          Organize your daily tasks, track your progress,
          and collaborate with others in one simple application.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/login"
            className="bg-blue-900 text-white px-8 py-3 rounded-lg hover:bg-blue-800"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-orange-700 text-white px-8 py-3 rounded-lg hover:bg-orange-800"
          >
            Create Account
          </Link>
        </div>
      </main>

      <footer className="text-center text-slate-600 p-6">
        <p>Task Manager | WEB215 MERN Project</p>
        <p>Developed by Ethan Perez</p>
      </footer>
    </div>
  );
};

export default HomePage;