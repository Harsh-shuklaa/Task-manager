import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { taskService } from "../services/taskService";
import { 
  LayoutDashboard, 
  Folder, 
  Plus, 
  LogOut, 
  Menu, 
  X, 
  ChevronDown, 
  ChevronRight,
  Calendar,
  PieChart,
  Timer,
  Moon,
  Sun
} from "lucide-react";
import { clsx } from "clsx";
import Notifications from "./Notifications";

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [projects, setProjects] = useState([]);
  const [isProjectsExpanded, setIsProjectsExpanded] = useState(true);
  const [newProjectName, setNewProjectName] = useState("");
  const [isAddingProject, setIsAddingProject] = useState(false);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    if (user?.uid) {
      const unsubscribeProjects = taskService.subscribeToProjects(user.uid, setProjects);
      const unsubscribeStats = taskService.subscribeToStats(user.uid, (data) => {
        setStreak(data?.streak || 0);
      });
      return () => {
        unsubscribeProjects();
        unsubscribeStats();
      };
    }
  }, [user]);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const handleAddProject = async (e) => {
    e.preventDefault();
    if (newProjectName.trim()) {
      await taskService.addProject(user.uid, {
        name: newProjectName,
        color: "#6366f1" // Default indigo
      });
      setNewProjectName("");
      setIsAddingProject(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Mobile Menu Button */}
      <button 
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-sm border border-gray-200"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <aside className={clsx(
        "fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-200 lg:translate-x-0 flex flex-col h-full",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold">
              {user?.displayName?.[0]?.toUpperCase() || "U"}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">{user?.displayName}</h2>
                <div className="flex items-center gap-1">
                  <button 
                    onClick={toggleTheme}
                    className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 transition-colors"
                    title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                  >
                    {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                  </button>
                  <Notifications />
                </div>
              </div>
              <div className="flex items-center gap-2 mt-1">
                 <span className="text-xs text-orange-500 font-bold flex items-center gap-1 bg-orange-50 dark:bg-orange-900/20 px-2 py-0.5 rounded-full">
                   🔥 {streak} Day Streak
                 </span>
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-1 no-scrollbar">
          <Link 
            to="/dashboard" 
            className={clsx(
              "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
              location.pathname === "/dashboard" && !location.search 
                ? "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300" 
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            )}
          >
            <LayoutDashboard size={18} />
            Inbox
          </Link>

          <Link
            to="/calendar"
            className={clsx(
              "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
              location.pathname === "/calendar"
                ? "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            )}
          >
            <Calendar size={18} />
            Calendar
          </Link>

          <Link
            to="/stats"
            className={clsx(
              "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
              location.pathname === "/stats"
                ? "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            )}
          >
            <PieChart size={18} />
            Stats
          </Link>

          <Link
            to="/pomodoro"
            className={clsx(
              "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
              location.pathname === "/pomodoro"
                ? "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            )}
          >
            <Timer size={18} />
            Focus Timer
          </Link>

          <div className="pt-4">
            <button 
              onClick={() => setIsProjectsExpanded(!isProjectsExpanded)}
              className="flex items-center justify-between w-full px-3 py-2 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider hover:text-gray-700 dark:hover:text-gray-200"
            >
              <span>Projects</span>
              {isProjectsExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </button>

            {isProjectsExpanded && (
              <div className="mt-1 space-y-1">
                {projects.map(project => (
                  <Link
                    key={project.id}
                    to={`/dashboard?projectId=${project.id}`}
                    className={clsx(
                      "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                      location.search === `?projectId=${project.id}`
                        ? "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                    )}
                  >
                    <Folder size={16} className="text-gray-400 dark:text-gray-500" />
                    <span className="truncate">{project.name}</span>
                  </Link>
                ))}

                {isAddingProject ? (
                  <form onSubmit={handleAddProject} className="px-3 py-2">
                    <input
                      type="text"
                      value={newProjectName}
                      onChange={(e) => setNewProjectName(e.target.value)}
                      placeholder="Project name..."
                      className="w-full text-sm px-2 py-1 border rounded focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                      autoFocus
                      onBlur={() => !newProjectName && setIsAddingProject(false)}
                    />
                  </form>
                ) : (
                  <button
                    onClick={() => setIsAddingProject(true)}
                    className="flex items-center gap-3 px-3 py-2 text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 w-full transition-colors"
                  >
                    <Plus size={16} />
                    Add Project
                  </button>
                )}
              </div>
            )}
          </div>
        </nav>

        <div className="p-4 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-red-600 dark:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 w-full transition-colors"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:pl-0 pt-16 lg:pt-0 h-full overflow-y-auto no-scrollbar transition-all duration-200">
        <div className="min-h-full">
          {children}
        </div>
      </main>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}
