import { Link } from "react-router-dom";
import { CheckCircle, Shield, Zap, LayoutDashboard } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
            Manage Your Tasks <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              With Efficiency
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Stay organized, focused, and get more done with Taskify. The modern task manager designed for personal productivity.
          </p>
          <div className="flex justify-center gap-4">
            {user ? (
               <Link
               to="/dashboard"
               className="flex items-center gap-2 px-8 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 transform hover:-translate-y-1"
             >
               <LayoutDashboard size={20} />
               Go to Dashboard
             </Link>
            ) : (
              <>
                <Link
                  to="/signup"
                  className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 transform hover:-translate-y-1"
                >
                  Get Started Free
                </Link>
                <Link
                  to="/login"
                  className="px-8 py-3 bg-white text-indigo-600 border border-indigo-100 rounded-xl font-semibold hover:bg-gray-50 transition-all shadow-sm"
                >
                  Login
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="bg-indigo-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6 text-indigo-600">
              <Zap size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Fast & Intuitive</h3>
            <p className="text-gray-600">
              Add tasks in seconds and organize them with ease using our clean interface.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6 text-purple-600">
              <Shield size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Secure & Private</h3>
            <p className="text-gray-600">
              Your tasks are stored locally on your device properly isolated for your account.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6 text-green-600">
              <CheckCircle size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Track Progress</h3>
            <p className="text-gray-600">
              Visual statistics help you see how much you've accomplished at a glance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
