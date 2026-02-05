import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { DragDropContext } from "@hello-pangea/dnd";
import TaskInput from "../components/TaskInput";
import TaskList from "../components/TaskList";
import TaskControls from "../components/TaskControls";
import Stats from "../components/Stats";
import { useAuth } from "../context/AuthContext";
import { taskService } from "../services/taskService";

export default function Dashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Advanced Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get("projectId") || "inbox";

  useEffect(() => {
    if (user?.uid) {
      setLoading(true);
      setError(null);
      
      const unsubscribe = taskService.subscribeToTasks(
        user.uid, 
        (fetchedTasks) => {
          setTasks(fetchedTasks);
          setLoading(false);
        },
        (err) => {
          console.error("Dashboard Subscription Error:", err);
          setError(err);
          setLoading(false);
        }
      );
      return () => unsubscribe();
    }
  }, [user]);

  if (error) {
    return (
      <div className="p-8 text-center">
        <div className="bg-red-50 text-red-600 p-4 rounded-xl inline-block mb-4">
          <p className="font-bold">Connection Error</p>
          <p className="text-sm mt-1">{error.message}</p>
        </div>
      </div>
    );
  }

  const addTask = async (taskData) => {
    try {
      await taskService.addTask(user.uid, { ...taskData, projectId });
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  const toggleTask = async (taskId) => {
    const task = tasks.find((t) => t.id === taskId);
    if (task) {
      try {
        await taskService.toggleTaskCompletion(user.uid, taskId, task.completed);
      } catch (error) {
        console.error("Error toggling task:", error);
      }
    }
  };

  const deleteTask = async (taskId) => {
    try {
      await taskService.deleteTask(user.uid, taskId);
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const editTask = (id, newTitle) => {
     // TODO: Implement updateTask in service
  };

  const handleDragEnd = async (result) => {
    if (!result.destination) return;
    
    // If we are not sorting by manual/order, we should probably switch or warn.
    // For smooth UX, let's just update the order field, and if the user switches to 'Manual', they see it.
    // BETTER: Auto-switch to 'manual' (or 'order') or just allow reordering to override?
    // Let's assume we want to support reordering always, but visual feedback depends on sort.
    if (sortBy !== 'manual') {
       if (!window.confirm("Switch to custom ordering to enable drag & drop?")) return;
       setSortBy('manual');
    }

    const items = Array.from(filteredAndSortedTasks);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    // Optimistic Update: Update the 'order' field of the involved tasks in the main state
    setTasks(prevTasks => {
      const newTasks = [...prevTasks];
      items.forEach((item, index) => {
        const taskIndex = newTasks.findIndex(t => t.id === item.id);
        if (taskIndex > -1) {
          newTasks[taskIndex] = { ...newTasks[taskIndex], order: index };
        }
      });
      return newTasks;
    });

    // Update backend
    const updates = items.map((task, index) => ({
       id: task.id,
       order: index
    }));
    await taskService.updateTaskOrder(user.uid, updates);
  };

  // Filter and Sort Logic
  const filteredAndSortedTasks = tasks
    // 1. Filter by Project
    .filter(t => projectId === "inbox" ? (!t.projectId || t.projectId === "inbox") : t.projectId === projectId)
    // 2. Filter by Status
    .filter(t => {
      if (filterStatus === "all") return true;
      if (filterStatus === "completed") return t.completed;
      if (filterStatus === "pending") return !t.completed;
      if (filterStatus === "high-priority") return !t.completed && t.priority === "High";
      return true;
    })
    // 3. Search
    .filter(t => {
      if (!searchQuery) return true;
      const query = searchQuery.toLowerCase();
      return (
        t.title.toLowerCase().includes(query) || 
        t.description?.toLowerCase().includes(query) ||
        t.tags?.some(tag => tag.toLowerCase().includes(query))
      );
    })
    // 4. Sort
    .sort((a, b) => {
      if (sortBy === "manual") {
        return (a.order || 0) - (b.order || 0);
      }
      if (sortBy === "newest") {
        return (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0); // Handle Firestore timestamp
      }
      if (sortBy === "oldest") {
        return (a.createdAt?.seconds || 0) - (b.createdAt?.seconds || 0);
      }
      if (sortBy === "due-date") {
        const da = a.dueDate ? new Date(a.dueDate) : Infinity;
        const db = b.dueDate ? new Date(b.dueDate) : Infinity;
        return da - db;
      }
      if (sortBy === "priority") {
        const pMap = { High: 3, Medium: 2, Low: 1 };
        return (pMap[b.priority] || 0) - (pMap[a.priority] || 0);
      }
      return 0;
    });

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 dark:bg-gray-900 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
              {projectId === "inbox" ? "Inbox" : "Project Tasks"}
            </h1>
            <p className="text-gray-500 dark:text-gray-400">
              {projectId === "inbox" ? "Manage your daily goals" : "Project specific tasks"}
            </p>
          </div>
          <div className="text-sm font-medium text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 px-3 py-1 rounded-full shadow-sm border border-gray-100 dark:border-gray-700">
            {filteredAndSortedTasks.length} {filteredAndSortedTasks.length === 1 ? 'Task' : 'Tasks'}
          </div>
        </header>

        <Stats tasks={tasks.filter(t => projectId === "inbox" ? (!t.projectId || t.projectId === "inbox") : t.projectId === projectId)} />
        
        <TaskInput onAddTask={addTask} />
        
        <TaskControls 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filterStatus={filterStatus}
          setFilterStatus={setFilterStatus}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />
        
        <DragDropContext onDragEnd={handleDragEnd}>
          <TaskList 
            tasks={filteredAndSortedTasks} 
            onToggle={toggleTask} 
            onDelete={deleteTask}
            onEdit={editTask}
          />
        </DragDropContext>
      </div>
    </div>
  );
}
