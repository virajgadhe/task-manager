import { Task } from "./types/task";
import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import TasksStats from "./components/TasksStats";
import Confetti from "react-confetti";
import { ToastContainer, toast } from "react-toastify";
import Login from "./components/Login";
import Register from "./components/Register";
import "react-toastify/dist/ReactToastify.css";
import useDarkMode from "./hooks/useDarkMode";
import useTasks from "./hooks/useTasks";
import ErrorMessage from "./components/ui/ErrorMessage";
import LoadingSpinner from "./components/ui/LoadingSpinner";
import { useAuth } from "./contexts/AuthContext";
import type { User } from "./types/task";

const CONFETTI_DURATION = 5000;

type Filter = "active" | "done" | "all";

export default function App() {
  const { isDark, toggle } = useDarkMode();
  const { user, logout } = useAuth();
  const [showLogin, setShowLogin] = useState(true);

  if (!user) {
    return showLogin ? (
      <Login onToggleForm={() => setShowLogin(false)} />
    ) : (
      <Register onToggleForm={() => setShowLogin(true)} />
    );
  }

  return (
    <AuthenticatedApp
      user={user}
      logout={logout}
      isDark={isDark}
      toggle={toggle}
    />
  );
}

type AuthenticatedAppProps = {
  user: User;
  logout: () => void;
  isDark: boolean;
  toggle: () => void;
};

function AuthenticatedApp({
  user,
  logout,
  isDark,
  toggle
}: AuthenticatedAppProps) {
  const {
    tasks,
    loading,
    error,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    refetch
  } = useTasks();

  const [showConfetti, setShowConfetti] = useState(false);
  const [sortByPriority, setSortByPriority] = useState(false);
  const [filter, setFilter] = useState<Filter>("active");
  const [searchTerm, setSearchTerm] = useState("");
  const FILTER_TABS: { key: Filter; label: string }[] = [
    { key: "active", label: "Active" },
    { key: "done", label: "Done" },
    { key: "all", label: "All" }
  ];

  useEffect(() => {
    if (!showConfetti) return;

    const timer = setTimeout(() => {
      setShowConfetti(false);
    }, CONFETTI_DURATION);

    return () => clearTimeout(timer);
  }, [showConfetti]);

  const handleToggle = async (id: number) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return null;

    if (!task.done) {
      setShowConfetti(true);
    }

    await toggleTask(id);
  };

  const handleUpdate = (
    id: number,
    name: string,
    priority?: Task["priority"]
  ) => {
    updateTask(id, {
      name,
      priority
    });
  };

  const handleDelete = async (id: number) => {
    const confirmed = confirm("Are you sure you want to delete this task?");
    if (!confirmed) return;

    await deleteTask(id);
    toast.success("Task deleted successfully");
  };

  const priorityOrder: Record<Task["priority"], number> = {
    high: 1,
    medium: 2,
    low: 3
  };

  const filteredTasks =
    filter === "active"
      ? tasks.filter((task) => !task.done)
      : filter === "done"
        ? tasks.filter((task) => task.done)
        : tasks;

  const searchedTasks = filteredTasks.filter((task) =>
    task.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const displayedTasks = sortByPriority
    ? [...searchedTasks].sort(
        (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]
      )
    : searchedTasks;

  const [dimensions, setDimensions] = useState(() => ({
    width: window.innerWidth,
    height: window.innerHeight
  }));

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100 transition-colors">
      {showConfetti && (
        <Confetti
          width={dimensions.width}
          height={dimensions.height}
          recycle={false}
          numberOfPieces={300}
          className="fixed inset-0 z-[9999] pointer-events-none"
        />
      )}

      <ToastContainer />

      {/* Header */}
      <header className="bg-blue-500 dark:bg-blue-600 text-white py-4 shadow-lg transition-colors">
        <div className="max-w-3xl mx-auto px-4 flex items-center relative">
          <div>
            <h1 className="text-2xl font-semibold">Task Manager</h1>
            <p className="text-sm mt-1">Welcome, {user.name}!</p>
          </div>

          <div className="absolute right-4 flex gap-2">
            <button
              onClick={toggle}
              className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded-md text-lg"
              aria-label="Toggle dark mode"
            >
              {isDark ? "☀️" : "🌙"}
            </button>
            <button
              onClick={logout}
              className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded-md text-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-3xl w-full mx-auto px-4 py-8 flex-1">
        <TaskForm
          onSubmit={async (task) => {
            await addTask(task);
            toast.success("Task added successfully");
          }}
        />

        <div className="flex flex-col sm:flex-row gap-3 mb-4 items-center">
          {/* Search */}
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="
            flex-1 px-3 py-2
            border border-gray-300 dark:border-gray-600
            rounded-lg
            bg-white dark:bg-gray-800
            text-gray-800 dark:text-gray-100
            focus:outline-none focus:ring-2 focus:ring-blue-500
            transition-colors"
          />

          {/* Sort */}
          <button
            onClick={() => setSortByPriority((prev) => !prev)}
            className={`
            flex items-center justify-center gap-2
            px-4 py-2 rounded-lg
            text-sm font-medium
            border transition-colors
      ${
        sortByPriority
          ? "bg-blue-500 border-blue-500 text-white hover:bg-blue-600"
          : "bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
      }
    `}
          >
            <span
              className={`
        w-9 h-5 flex items-center rounded-full
        transition-colors
        ${sortByPriority ? "bg-white/30" : "bg-gray-300 dark:bg-gray-600"}
      `}
            >
              <span
                className={`
          w-4 h-4 bg-white rounded-full shadow
          transform transition-transform
          ${sortByPriority ? "translate-x-4" : "translate-x-1"}
        `}
              />
            </span>

            <span className="whitespace-nowrap">
              {sortByPriority ? "Priority On" : "Priority Off"}
            </span>
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-4">
          {FILTER_TABS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`
              px-4 py-2 rounded-md text-sm text-white
              ${filter === key ? "bg-blue-500" : "bg-gray-400 hover:bg-gray-500"}
            `}
            >
              {label}
            </button>
          ))}
        </div>

        <TasksStats tasks={displayedTasks} />

        <section>
          <h2 className="text-lg font-semibold mb-2 dark:text-white flex items-center gap-2">
            My Tasks
            {!loading && (
              <span
                onClick={refetch}
                className="text-sm text-blue-400 cursor-pointer hover:underline"
              >
                ↻ Refresh
              </span>
            )}
          </h2>

          {loading && <LoadingSpinner message="Loading tasks..." />}

          {error && <ErrorMessage message={error} />}

          {!loading && !error && displayedTasks.length === 0 && (
            <p className="text-gray-500 dark:text-gray-400">No tasks yet.</p>
          )}

          {!loading && !error && displayedTasks.length > 0 && (
            <TaskList
              tasks={displayedTasks}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onUpdate={handleUpdate}
            />
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center py-4">
        Copyright &copy; {new Date().getFullYear()}. All rights reserved.
      </footer>
    </div>
  );
}
