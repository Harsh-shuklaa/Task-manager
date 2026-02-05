import { useState, useEffect, useRef } from "react";
import { Bell, Calendar, X } from "lucide-react";
import { taskService } from "../services/taskService";
import { useAuth } from "../context/AuthContext";
import { format, isToday, isPast, isSameDay } from "date-fns";

export default function Notifications() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (user?.uid) {
      const unsubscribe = taskService.subscribeToTasks(user.uid, (fetchedTasks) => {
        // Filter tasks that are pending AND (due today or overdue)
        const dueTasks = fetchedTasks.filter(t => {
          if (t.completed || !t.dueDate) return false;
          const due = new Date(t.dueDate);
          return isToday(due) || isPast(due);
        });
        setTasks(dueTasks);
      });
      return () => unsubscribe();
    }
  }, [user]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors relative"
      >
        <Bell size={20} />
        {tasks.length > 0 && (
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
        )}
      </button>

      {isOpen && (
        <div className="absolute left-0 mt-2 w-80 md:w-96 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200 origin-top-left">
          <div className="p-4 border-b border-gray-50 dark:border-gray-700 flex justify-between items-center">
            <h3 className="font-semibold text-gray-800 dark:text-gray-100">Notifications</h3>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
              <X size={16} />
            </button>
          </div>
          
          <div className="max-h-80 overflow-y-auto">
            {tasks.length > 0 ? (
              <div className="divide-y divide-gray-50 dark:divide-gray-700">
                {tasks.map(task => {
                  const isOverdue = isPast(new Date(task.dueDate)) && !isToday(new Date(task.dueDate));
                  return (
                    <div key={task.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-200 line-clamp-1">{task.title}</span>
                        {isOverdue && (
                          <span className="text-[10px] font-bold text-red-500 bg-red-50 dark:bg-red-900/20 px-1.5 py-0.5 rounded">
                            OVERDUE
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                        <Calendar size={12} />
                        {isToday(new Date(task.dueDate)) ? "Due Today" : `Due ${format(new Date(task.dueDate), "MMM d")}`}
                      </p>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-8 text-center text-gray-400 dark:text-gray-500">
                <Bell size={24} className="mx-auto mb-2 opacity-20" />
                <p className="text-sm">No new notifications</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
