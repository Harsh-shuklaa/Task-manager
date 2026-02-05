import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, CheckCircle, Coffee, Brain } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { taskService } from "../services/taskService";
import TaskItem from "../components/TaskItem";

export default function Pomodoro() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [mode, setMode] = useState("focus"); // focus, shortBreak, longBreak
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [cycles, setCycles] = useState(0);

  const timerRef = useRef(null);

  const modes = {
    focus: { label: "Focus", minutes: 25, color: "text-indigo-600", bg: "bg-indigo-50" },
    shortBreak: { label: "Short Break", minutes: 5, color: "text-green-600", bg: "bg-green-50" },
    longBreak: { label: "Long Break", minutes: 15, color: "text-blue-600", bg: "bg-blue-50" }
  };

  useEffect(() => {
    if (user?.uid) {
      const unsubscribe = taskService.subscribeToTasks(user.uid, (fetchedTasks) => {
        // Only show pending tasks
        setTasks(fetchedTasks.filter(t => !t.completed));
      });
      return () => unsubscribe();
    }
  }, [user]);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      clearInterval(timerRef.current);
      setIsActive(false);
      handleTimerComplete();
    }
    return () => clearInterval(timerRef.current);
  }, [isActive, timeLeft]);

  useEffect(() => {
    if ("Notification" in window && Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  }, []);

  const handleTimerComplete = () => {
    const title = mode === "focus" ? "Focus session complete!" : "Break over!";
    const body = mode === "focus" ? "Great job! Take a short break." : "Ready to focus again?";

    if ("Notification" in window && Notification.permission === "granted") {
      new Notification(title, { body });
    } else {
      alert(title);
    }

    if (mode === "focus") {
      setCycles(c => c + 1);
    }
  };

  const switchMode = (newMode) => {
    setMode(newMode);
    setTimeLeft(modes[newMode].minutes * 60);
    setIsActive(false);
  };

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(modes[mode].minutes * 60);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((modes[mode].minutes * 60 - timeLeft) / (modes[mode].minutes * 60)) * 100;

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 dark:bg-gray-900 p-4 md:p-8 flex flex-col items-center">
      <div className="max-w-2xl w-full">
        <header className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white flex items-center justify-center gap-3">
            <Brain className="text-indigo-600 dark:text-indigo-400" />
            Focus Timer
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">Pick a task and stay focused.</p>
        </header>

        {/* Timer Card */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-700 p-8 mb-8 text-center relative overflow-hidden">
          {/* Progress Bar Background */}
          <div className="absolute bottom-0 left-0 h-1 bg-gray-100 dark:bg-gray-700 w-full">
            <div 
              className={`h-full transition-all duration-1000 ${mode === 'focus' ? 'bg-indigo-500' : 'bg-green-500'}`} 
              style={{ width: `${progress}%` }} 
            />
          </div>

          {/* Mode Switcher */}
          <div className="flex justify-center gap-2 mb-8">
            {Object.keys(modes).map((m) => (
              <button
                key={m}
                onClick={() => switchMode(m)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  mode === m 
                    ? `${modes[m].bg} ${modes[m].color} shadow-sm ring-1 ring-inset` 
                    : "text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
                }`}
              >
                {modes[m].label}
              </button>
            ))}
          </div>

          {/* Timer Display */}
          <div className="text-8xl font-black text-gray-800 dark:text-white tracking-tight mb-8 font-mono">
            {formatTime(timeLeft)}
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-6">
            <button
              onClick={toggleTimer}
              className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all transform hover:scale-105 active:scale-95 shadow-lg ${
                isActive 
                  ? "bg-amber-100 text-amber-600" 
                  : "bg-indigo-600 text-white"
              }`}
            >
              {isActive ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" />}
            </button>
            <button
              onClick={resetTimer}
              className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
            >
              <RotateCcw size={24} />
            </button>
          </div>
          
          <div className="mt-6 text-sm text-gray-400 dark:text-gray-500">
            Sessions completed: <span className="font-bold text-gray-700 dark:text-gray-300">{cycles}</span>
          </div>
        </div>

        {/* Task Selection */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <CheckCircle size={20} className="text-indigo-600 dark:text-indigo-400" />
            Working on
          </h3>
          
          {selectedTaskId ? (
             <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/50 rounded-xl p-4 flex justify-between items-center">
               <span className="font-medium text-indigo-900 dark:text-indigo-200">
                 {tasks.find(t => t.id === selectedTaskId)?.title || "Selected Task"}
               </span>
               <button 
                onClick={() => setSelectedTaskId(null)}
                className="text-xs text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 underline"
               >
                 Change
               </button>
             </div>
          ) : (
            <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
              <p className="text-sm text-gray-400 mb-2">Select a task to focus on:</p>
              {tasks.length > 0 ? (
                tasks.map(task => (
                  <div 
                    key={task.id}
                    onClick={() => setSelectedTaskId(task.id)}
                    className="p-3 rounded-lg border border-gray-100 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 cursor-pointer transition-all group"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700 dark:text-gray-200 font-medium group-hover:text-indigo-700 dark:group-hover:text-indigo-400">{task.title}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                        task.priority === 'High' ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                      }`}>
                        {task.priority}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 text-gray-400 text-sm">No pending tasks found.</div>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
