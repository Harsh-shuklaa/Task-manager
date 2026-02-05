import { useState, useEffect } from "react";
import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  isSameMonth, 
  isSameDay, 
  isToday,
  addMonths,
  subMonths
} from "date-fns";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { taskService } from "../services/taskService";
import TaskItem from "../components/TaskItem";

export default function CalendarView() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [loading, setLoading] = useState(true);

  // Fetch all tasks
  useEffect(() => {
    if (user?.uid) {
      const unsubscribe = taskService.subscribeToTasks(user.uid, (fetchedTasks) => {
        setTasks(fetchedTasks);
        setLoading(false);
      });
      return () => unsubscribe();
    }
  }, [user]);

  // Calendar Gird Calculation
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);
  
  const calendarDays = eachDayOfInterval({
    start: startDate,
    end: endDate
  });

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  const tasksForSelectedDate = tasks.filter(task => 
    task.dueDate && isSameDay(new Date(task.dueDate), selectedDate)
  );

  const getTasksForDay = (day) => {
    return tasks.filter(task => 
      task.dueDate && isSameDay(new Date(task.dueDate), day)
    );
  };

  const priorityColors = {
    High: "bg-red-500",
    Medium: "bg-yellow-500",
    Low: "bg-blue-500"
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 dark:bg-gray-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Calendar Column */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <header className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              {format(currentDate, "MMMM yyyy")}
            </h2>
            <div className="flex gap-2">
              <button onClick={prevMonth} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-gray-600 dark:text-gray-300 transition-colors">
                <ChevronLeft size={20} />
              </button>
              <button onClick={() => setCurrentDate(new Date())} className="px-3 py-1 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-600 transition-colors">
                Today
              </button>
              <button onClick={nextMonth} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-gray-600 dark:text-gray-300 transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
          </header>

          <div className="grid grid-cols-7 gap-4 mb-4">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center text-sm font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-px bg-gray-100 dark:bg-gray-700 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-700">
            {calendarDays.map((day, dayIdx) => {
              const dayTasks = getTasksForDay(day);
              const isSelected = isSameDay(day, selectedDate);
              const isCurrentMonth = isSameMonth(day, monthStart);
              
              return (
                <div 
                  key={day.toString()}
                  onClick={() => setSelectedDate(day)}
                  className={`
                    min-h-[80px] md:min-h-[100px] bg-white dark:bg-gray-800 p-2 cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-gray-700
                    ${!isCurrentMonth ? 'text-gray-300 dark:text-gray-600 bg-gray-50/50 dark:bg-gray-900/50' : 'text-gray-700 dark:text-gray-300'}
                    ${isSelected ? 'ring-2 ring-indigo-500 ring-inset z-10' : ''}
                    ${isToday(day) ? 'bg-indigo-50/30 dark:bg-indigo-900/20' : ''}
                  `}
                >
                  <div className="flex justify-between items-start">
                    <span className={`
                      text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full
                      ${isToday(day) ? 'bg-indigo-600 text-white' : ''}
                    `}>
                      {format(day, 'd')}
                    </span>
                    {dayTasks.length > 0 && (
                      <span className="text-[10px] bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-1.5 py-0.5 rounded-full font-medium hidden md:block">
                        {dayTasks.length}
                      </span>
                    )}
                  </div>
                  
                  {/* Task Indicators */}
                  <div className="flex flex-col gap-1 mt-2">
                    {dayTasks.slice(0, 3).map(task => (
                      <div key={task.id} className="hidden md:flex items-center gap-1">
                         <div className={`w-2 h-2 rounded-full ${priorityColors[task.priority] || 'bg-gray-400'}`} />
                         <span className="text-[10px] truncate w-full text-gray-500 dark:text-gray-400">{task.title}</span>
                      </div>
                    ))}
                    {/* Mobile Dots */}
                    <div className="flex justify-center gap-1 md:hidden mt-1">
                      {dayTasks.slice(0, 3).map(task => (
                         <div key={task.id} className={`w-1.5 h-1.5 rounded-full ${priorityColors[task.priority] || 'bg-gray-400'}`} />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Day Column */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 flex flex-col h-full">
          <header className="mb-6 pb-6 border-b border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
              <CalendarIcon size={20} className="text-indigo-600 dark:text-indigo-400" />
              {format(selectedDate, "EEEE, MMM do")}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              {tasksForSelectedDate.length} {tasksForSelectedDate.length === 1 ? 'task' : 'tasks'} for this day
            </p>
          </header>

          <div className="flex-1 overflow-y-auto space-y-3">
            {tasksForSelectedDate.length > 0 ? (
              tasksForSelectedDate.map(task => (
                <TaskItem 
                  key={task.id} 
                  task={task} 
                  onToggle={(id, val) => taskService.toggleTaskCompletion(user.uid, id, val)}
                  onDelete={(id) => taskService.deleteTask(user.uid, id)}
                  // Edit not fully implemented in UI yet
                  onEdit={() => {}}
                />
              ))
            ) : (
              <div className="text-center py-10 text-gray-400 dark:text-gray-500">
                <p>No tasks scheduled for this day.</p>
                <div className="mt-4 text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                  Go to Dashboard to add tasks
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
