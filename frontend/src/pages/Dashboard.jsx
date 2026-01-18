import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LayoutDashboard, Users, DoorOpen, ClipboardList, Grid } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({
    studentCount: 0,
    classroomCount: 0,
    examCount: 0,
    allocationCount: 0,
    recentExams: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/dashboard/stats`);
        setData(res.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching dashboard stats:', err);
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const stats = [
    { name: 'Total Students', value: data.studentCount.toLocaleString(), icon: Users, color: 'text-blue-400', link: '/students' },
    { name: 'Classrooms', value: data.classroomCount.toLocaleString(), icon: DoorOpen, color: 'text-green-400', link: '/classrooms' },
    { name: 'Pending Exams', value: data.examCount.toLocaleString(), icon: ClipboardList, color: 'text-yellow-400', link: '/exams' },
    { name: 'Total Allocations', value: data.allocationCount.toLocaleString(), icon: Grid, color: 'text-purple-400', link: '/allocations' },
  ];

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-4xl font-extrabold tracking-tight">Dashboard</h1>
        <p className="text-gray-400 mt-2">Welcome back! Here's an overview of your seating arrangements.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Link 
            key={stat.name} 
            to={`/admin${stat.link}`}
            className="bg-gray-800 p-6 rounded-2xl border border-gray-700 hover:border-blue-500 transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <stat.icon className={`${stat.color} w-8 h-8`} />
              <span className="text-gray-500 text-xs font-semibold uppercase tracking-wider">View All</span>
            </div>
            <p className="text-3xl font-bold">{stat.value}</p>
            <p className="text-gray-400 text-sm mt-1">{stat.name}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
        <div className="bg-gray-800 p-8 rounded-3xl border border-gray-700">
          <h2 className="text-2xl font-bold mb-6">Recent Exams</h2>
          <div className="space-y-4">
            {loading ? (
              <p className="text-gray-500 italic">Updating statistics...</p>
            ) : data.recentExams.length === 0 ? (
              <p className="text-gray-500 italic">No recent activity</p>
            ) : data.recentExams.map((exam) => (
              <div key={exam._id} className="flex items-center justify-between p-5 bg-gray-700/30 rounded-2xl border border-gray-700/50 hover:border-gray-600 transition-colors">
                <div className="flex-1">
                  <p className="font-bold text-lg text-white">{exam.title}</p>
                  <p className="text-sm text-gray-400 mt-0.5">
                    {new Date(exam.date).toLocaleDateString()} • {exam.startTime}
                  </p>
                </div>
                <button 
                  onClick={() => navigate('/admin/allocations', { state: { examId: exam._id } })}
                  className="bg-gray-800 hover:bg-gray-700 text-blue-400 px-4 py-2 rounded-xl text-sm font-bold transition-all border border-gray-700"
                >
                  Manage
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-800 p-8 rounded-3xl border border-gray-700">
          <h2 className="text-2xl font-bold mb-6">Action Quicklinks</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button 
              onClick={() => navigate('/admin/allocations')}
              className="bg-blue-600 hover:bg-blue-500 py-4 px-6 rounded-2xl font-bold transition-all shadow-lg shadow-blue-900/20"
            >
              Generate Seating
            </button>
            <button 
              onClick={() => navigate('/admin/students')}
              className="bg-gray-700 hover:bg-gray-600 py-4 px-6 rounded-2xl font-bold transition-all border border-gray-600"
            >
              Import Data
            </button>
            <button 
              onClick={() => navigate('/admin/classrooms')}
              className="bg-gray-700 hover:bg-gray-600 py-4 px-6 rounded-2xl font-bold transition-all border border-gray-600"
            >
              Manage Rules
            </button>
            <button 
              onClick={() => navigate('/admin/allocations')}
              className="bg-purple-600 hover:bg-purple-500 py-4 px-6 rounded-2xl font-bold transition-all shadow-lg shadow-purple-900/20"
            >
              Export Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
