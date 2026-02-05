import { Trash2, Edit2, Check, X, Calendar, Flag, Tag, ChevronDown, ChevronRight, Plus, Square, CheckSquare } from "lucide-react";
import { useState } from "react";
import { format } from "date-fns";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { useAuth } from "../context/AuthContext";
import { taskService } from "../services/taskService";

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const priorityColors = {
  High: "bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800/50",
  Medium: "bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-800/50",
  Low: "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800/50"
};

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [isExpanded, setIsExpanded] = useState(false);
  const [newSubtask, setNewSubtask] = useState("");

  const handleSave = () => {
    if (editTitle.trim()) {
      onEdit(task.id, editTitle);
      setIsEditing(false);
    }
  };

  const addSubtask = async () => {
    if (!newSubtask.trim()) return;
    try {
      await taskService.addSubtask(user.uid, task.id, newSubtask);
      setNewSubtask("");
    } catch (error) {
      console.error("Error adding subtask:", error);
    }
  };

  const toggleSubtask = async (subtaskId) => {
    try {
      await taskService.toggleSubtask(user.uid, task.id, subtaskId);
    } catch (error) {
       console.error("Error toggling subtask:", error);
    }
  };

  const deleteSubtask = async (subtaskId) => {
    try {
      await taskService.deleteSubtask(user.uid, task.id, subtaskId);
    } catch (error) {
      console.error("Error deleting subtask:", error);
    }
  };

  return (
    <div className={cn(
      "group flex flex-col p-4 mb-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-100 dark:border-gray-700",
      task.completed && "opacity-75 bg-gray-50/80 dark:bg-gray-800/50"
    )}>
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggle(task.id)}
          className={cn(
            "mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors flex-shrink-0",
            task.completed
              ? "bg-green-500 border-green-500 text-white"
              : "border-gray-300 dark:border-gray-500 hover:border-indigo-500 dark:hover:border-indigo-400 text-transparent"
          )}
        >
          <Check size={14} strokeWidth={3} />
        </button>
        
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSave(); }} 
              className="flex gap-2"
            >
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="flex-1 px-2 py-1 bg-gray-50 dark:bg-gray-700 rounded border border-indigo-200 dark:border-gray-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:text-gray-100"
                autoFocus
              />
              <button type="submit" className="text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300">
                <Check size={18} />
              </button>
              <button 
                type="button" 
                onClick={() => { setIsEditing(false); setEditTitle(task.title); }}
                className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
              >
                <X size={18} />
              </button>
            </form>
          ) : (
            <div>
              <div className="flex items-start justify-between gap-2">
                <span 
                  className={cn(
                    "font-medium text-gray-800 dark:text-gray-200 break-words",
                    task.completed && "line-through text-gray-400 dark:text-gray-500"
                  )}
                >
                  {task.title}
                </span>
                
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => setIsEditing(true)}
                    className="p-1.5 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    onClick={() => onDelete(task.id)}
                    className="p-1.5 text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              
              {task.description && (
                <p className={cn("text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2", task.completed && "line-through opacity-70")}>
                  {task.description}
                </p>
              )}

              {/* Subtasks Section */}
              <div className="mt-3">
                 <div className="flex items-center gap-2 mb-2">
                    {task.subtasks && task.subtasks.length > 0 && (
                      <button 
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors"
                      >
                        {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                        {task.subtasks.filter(t => t.completed).length}/{task.subtasks.length} subtasks
                      </button>
                    )}
                    
                    {!task.subtasks?.length && (
                        <button 
                          onClick={() => setIsExpanded(true)}
                          className="flex items-center gap-1 text-xs font-medium text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                        >
                          <Plus size={14} /> Add subtask
                        </button>
                    )}
                 </div>

                 {isExpanded && (
                   <div className="pl-2 space-y-2">
                     {/* Existing Subtasks */}
                     {task.subtasks?.map(subtask => (
                       <div key={subtask.id} className="flex items-center gap-2 group/sub">
                         <button
                           onClick={() => toggleSubtask(subtask.id)}
                           className="text-gray-400 hover:text-indigo-600 dark:text-gray-500 dark:hover:text-indigo-400 transition-colors"
                         >
                           {subtask.completed ? <CheckSquare size={14} /> : <Square size={14} />}
                         </button>
                         <span className={cn(
                           "text-sm flex-1 text-gray-700 dark:text-gray-300",
                           subtask.completed && "line-through text-gray-400 dark:text-gray-500"
                         )}>
                           {subtask.title}
                         </span>
                         <button 
                           onClick={() => deleteSubtask(subtask.id)}
                           className="text-gray-300 hover:text-red-500 opacity-0 group-hover/sub:opacity-100 transition-opacity"
                         >
                            <X size={14} />
                         </button>
                       </div>
                     ))}

                     {/* Add New Subtask Input */}
                     <form onSubmit={(e) => { e.preventDefault(); addSubtask(); }} className="flex items-center gap-2 mt-2">
                       <Plus size={14} className="text-gray-400" />
                       <input
                         type="text"
                         value={newSubtask}
                         onChange={(e) => setNewSubtask(e.target.value)}
                         placeholder="New subtask..."
                         className="flex-1 bg-transparent text-sm border-none focus:ring-0 text-gray-700 dark:text-gray-200 placeholder-gray-400"
                       />
                     </form>
                   </div>
                 )}
              </div>

              <div className="flex flex-wrap items-center gap-2 mt-3 text-xs">
                {task.priority && (
                  <span className={cn("px-2 py-0.5 rounded-full border font-medium", priorityColors[task.priority])}>
                    {task.priority}
                  </span>
                )}
                
                {task.dueDate && (
                  <span className={cn(
                    "flex items-center gap-1 px-2 py-0.5 rounded-full border",
                    new Date(task.dueDate) < new Date() && !task.completed 
                      ? "bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border-red-100 dark:border-red-800/30" 
                      : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-600"
                  )}>
                    <Calendar size={12} />
                    {format(new Date(task.dueDate), "MMM d, h:mm a")}
                  </span>
                )}

                {task.tags && task.tags.length > 0 && (
                  <div className="flex gap-1" >
                    {task.tags.map(tag => (
                      <span key={tag} className="flex items-center gap-1 px-2 py-0.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full border border-indigo-100 dark:border-indigo-800/50">
                        <Tag size={10} />
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
