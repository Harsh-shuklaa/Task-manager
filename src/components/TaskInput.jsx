import { useState } from "react";
import { Plus, Calendar, Tag, AlertCircle, Wand2 } from "lucide-react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { aiService } from "../services/aiService";

export default function TaskInput({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState(null);
  const [tags, setTags] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddTask({
      title,
      description,
      priority,
      dueDate,
      tags: tags.split(",").map(t => t.trim()).filter(Boolean)
    });

    setTitle("");
    setDescription("");
    setPriority("Medium");
    setDueDate(null);
    setTags("");
    setIsExpanded(false);
  };

  const handleAISuggest = async () => {
    if (!title.trim()) {
      alert("Please enter a basic task title first (e.g., 'Plan Birthday')");
      return;
    }

    setIsGenerating(true);
    try {
      const suggestions = await aiService.suggestTasks(title);
      
      // Auto-add suggested tasks
      suggestions.forEach(task => {
        onAddTask({
          ...task,
          description: `AI Generated for: ${title}`,
          dueDate: new Date(), // Due today by default
          tags: ["AI"]
        });
      });
      
      setTitle(""); // Clear input
      setIsExpanded(false);
      alert(`✨ Added ${suggestions.length} tasks!`);

    } catch (error) {
      console.error("AI Error:", error);
      alert("Failed to generate tasks. Try again!");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 p-4 mb-6 transition-all ring-1 ring-gray-100 dark:ring-gray-700 focus-within:ring-2 focus-within:ring-indigo-500/20">
      <form onSubmit={handleSubmit}>
        <div className="flex items-center gap-3">
          <button 
            type="button"
            className="w-6 h-6 rounded-full border-2 border-gray-300 dark:border-gray-500 flex items-center justify-center text-gray-300 dark:text-gray-500 hover:border-indigo-500 hover:text-indigo-500 dark:hover:border-indigo-400 dark:hover:text-indigo-400 transition-colors"
          >
            <Plus size={14} strokeWidth={3} />
          </button>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onFocus={() => setIsExpanded(true)}
            placeholder="Add a new task..."
            className="flex-1 text-base bg-transparent border-none focus:ring-0 placeholder-gray-400 dark:placeholder-gray-500 text-gray-700 dark:text-gray-100"
          />
          {isExpanded && (
            <button
              type="button"
              onClick={handleAISuggest}
              disabled={isGenerating}
              className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-full transition-all ${
                isGenerating 
                  ? "bg-purple-100 text-purple-400 cursor-wait" 
                  : "bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900/50"
              }`}
            >
              <Wand2 size={12} className={isGenerating ? "animate-spin" : ""} />
              {isGenerating ? "Magic..." : "AI Suggest"}
            </button>
          )}
        </div>

        {isExpanded && (
          <div className="mt-4 pl-9 space-y-4 animate-in slide-in-from-top-2 duration-200">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description (optional)"
              className="w-full text-sm text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-700 rounded-lg p-2 border border-blue-100 dark:border-gray-600 focus:outline-none focus:border-indigo-300 dark:focus:border-indigo-500"
              rows={2}
            />
            
            <div className="flex flex-wrap items-center gap-3">
              {/* Priority */}
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="text-xs font-medium bg-gray-50 dark:bg-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-600 rounded-md px-2 py-1.5 focus:outline-none focus:border-indigo-500"
              >
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
              </select>

              {/* Date Picker */}
              <div className="relative">
                <DatePicker
                  selected={dueDate}
                  onChange={(date) => setDueDate(date)}
                  placeholderText="Due Date"
                  className="text-xs font-medium bg-gray-50 dark:bg-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-600 rounded-md px-2 py-1.5 focus:outline-none focus:border-indigo-500 w-28 cursor-pointer"
                  dateFormat="MMM d"
                />
                <Calendar className="absolute right-2 top-1.5 text-gray-400 pointer-events-none" size={12} />
              </div>

              {/* Tags */}
              <div className="flex-1 min-w-[120px] relative">
                <Tag className="absolute left-2 top-1.5 text-gray-400" size={12} />
                <input 
                  type="text"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="Tags (comma separated)"
                  className="w-full text-xs bg-gray-50 dark:bg-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-600 rounded-md pl-6 pr-2 py-1.5 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                className="px-4 py-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!title.trim()}
                className="px-4 py-2 text-sm font-medium bg-indigo-600 dark:bg-indigo-500 text-white rounded-lg hover:bg-indigo-700 dark:hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm shadow-indigo-200 dark:shadow-none"
              >
                Add Task
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
