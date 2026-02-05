import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { taskService } from "../services/taskService";
import { PieChart, BarChart2, TrendingUp, CheckCircle, Clock, AlertTriangle } from "lucide-react";
import { clsx } from "clsx";

export default function StatsPage() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.uid) {
      const unsubscribe = taskService.subscribeToTasks(user.uid, (fetchedTasks) => {
        setTasks(fetchedTasks);
        setLoading(false);
      });
      return () => unsubscribe();
    }
  }, [user]);

  // Calculations
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  const priorityCounts = {
    High: tasks.filter(t => t.priority === "High" && !t.completed).length,
    Medium: tasks.filter(t => t.priority === "Medium" && !t.completed).length,
    Low: tasks.filter(t => t.priority === "Low" && !t.completed).length,
  };

  // Group by Project (Simple implementation assuming we have project names, or just IDs for now)
  // Since we don't have project names in tasks directly (only IDs), we might need to fetch projects or just show IDs
  // For V1, let's stick to Priorities and Completion.
  
  const StatCard = ({ title, value, subtitle, icon: Icon, color }) => (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-start justify-between">
      <div>
        <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-gray-800 dark:text-white">{value}</h3>
        {subtitle && <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">{subtitle}</p>}
      </div>
      <div className={`p-3 rounded-xl ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 dark:bg-gray-900 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-10">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white flex items-center gap-3">
            <TrendingUp className="text-indigo-600 dark:text-indigo-400" />
            Productivity Insights
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">Track your progress and habits.</p>
        </header>

        {/* Top Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard 
            title="Completion Rate" 
            value={`${completionRate}%`} 
            subtitle={`${completedTasks} of ${totalTasks} tasks done`}
            icon={PieChart}
            color="bg-indigo-500"
          />
          <StatCard 
            title="Pending Tasks" 
            value={pendingTasks} 
            subtitle="Tasks waiting for action"
            icon={Clock}
            color="bg-orange-500"
          />
          <StatCard 
            title="Completed Tasks" 
            value={completedTasks} 
            subtitle="Lifetime completed"
            icon={CheckCircle}
            color="bg-green-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Priority Distribution */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
              <BarChart2 size={20} className="text-gray-400" />
              Active Tasks by Priority
            </h3>
            
            <div className="space-y-6">
              {[
                { label: "High Priority", count: priorityCounts.High, color: "bg-red-500", bg: "bg-red-50 dark:bg-red-900/20" },
                { label: "Medium Priority", count: priorityCounts.Medium, color: "bg-yellow-500", bg: "bg-yellow-50 dark:bg-yellow-900/20" },
                { label: "Low Priority", count: priorityCounts.Low, color: "bg-blue-500", bg: "bg-blue-50 dark:bg-blue-900/20" }
              ].map(stat => (
                <div key={stat.label}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-gray-600 dark:text-gray-300">{stat.label}</span>
                    <span className="font-bold text-gray-800 dark:text-white">{stat.count}</span>
                  </div>
                  <div className="h-3 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${stat.color}`} 
                      style={{ width: `${totalTasks ? (stat.count / totalTasks) * 100 : 0}%` }} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity / Visual Placeholder */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-8 text-white relative overflow-hidden shadow-lg">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-4">Keep it up!</h3>
              <p className="text-indigo-100 mb-6 leading-relaxed">
                "Productivity is never an accident. It is always the result of a commitment to excellence, intelligent planning, and focused effort."
              </p>
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg text-sm font-medium">
                <CheckCircle size={16} />
                {completedTasks} tasks crushed so far
              </div>
            </div>
            
            {/* Decor */}
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-purple-500/30 rounded-full blur-3xl pointer-events-none" />
          </div>

        </div>
      </div>
    </div>
  );
}
