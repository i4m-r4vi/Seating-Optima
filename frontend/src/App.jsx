import React, { useState } from 'react';
import { Routes, Route, NavLink, Link, Navigate, useLocation } from 'react-router-dom';
import { Menu, X, LogOut, Shield } from 'lucide-react';
import StudentSearch from './pages/StudentSearch';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import StudentManagement from './pages/StudentManagement';
import ClassroomManagement from './pages/ClassroomManagement';
import ExamManagement from './pages/ExamManagement';
import AllocationView from './pages/AllocationView';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/adminn/login" replace />;
  return children;
};

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin') && location.pathname !== '/adminn/login';
  const token = localStorage.getItem('token');

  const navLinks = [
    { path: '/admin/dashboard', label: 'Dashboard' },
    { path: '/admin/students', label: 'Students' },
    { path: '/admin/classrooms', label: 'Classrooms' },
    { path: '/admin/exams', label: 'Exams' },
    { path: '/admin/allocations', label: 'Allocations' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/adminn/login';
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const linkClass = ({ isActive }) => 
    `transition-colors duration-200 font-semibold text-sm flex items-center gap-2 ${
      isActive ? 'text-blue-400' : 'text-gray-400 hover:text-white'
    }`;

  const mobileLinkClass = ({ isActive }) => 
    `block py-3 px-4 rounded-xl transition-all duration-200 font-bold ${
      isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' : 'text-gray-400 hover:bg-gray-700/50 hover:text-white'
    }`;

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans selection:bg-blue-500/30 flex flex-col">
      <nav className="bg-gray-800/80 backdrop-blur-md border-b border-gray-700/50 px-6 py-4 sticky top-0 z-[100]">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/" className="text-2xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent tracking-tighter hover:opacity-80 transition-opacity">
            SEATING<span className="text-white">OPTIMA</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {isAdminPath && navLinks.map((link) => (
              <NavLink key={link.path} to={link.path} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
            {!isAdminPath && (
              <Link to="/admin/login" className="text-gray-400 hover:text-white font-bold text-sm flex items-center gap-2 bg-gray-700/50 px-4 py-2 rounded-xl transition-all">
                <Shield size={16} /> Admin Portal
              </Link>
            )}
            {isAdminPath && token && (
              <button onClick={handleLogout} className="text-red-400 hover:text-red-300 font-bold text-sm flex items-center gap-2 ml-4">
                <LogOut size={16} /> Logout
              </button>
            )}
          </div>

          {/* Hamburger Button */}
          {isAdminPath && (
            <button 
              onClick={toggleMenu}
              className="md:hidden p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-xl transition-all"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          )}
          {!isAdminPath && (
             <Link to="/admin/login" className="md:hidden p-2 text-gray-400 hover:text-white">
                <Shield size={24} />
             </Link>
          )}
        </div>

        {/* Mobile Menu Tray */}
        {isMenuOpen && isAdminPath && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-gray-800 border-b border-gray-700 p-4 space-y-2 animate-in fade-in slide-in-from-top-4 duration-200">
            {navLinks.map((link) => (
              <NavLink 
                key={link.path} 
                to={link.path} 
                onClick={() => setIsMenuOpen(false)}
                className={mobileLinkClass}
              >
                {link.label}
              </NavLink>
            ))}
            <button onClick={handleLogout} className="w-full text-left py-3 px-4 rounded-xl text-red-400 font-bold hover:bg-gray-700/50">
              Logout
            </button>
          </div>
        )}
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-10 w-full flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<StudentSearch />} />
          <Route path="/admin/login" element={<Login />} />

          {/* Protected Admin Routes */}
          <Route path="/admin/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/admin/students" element={<ProtectedRoute><StudentManagement /></ProtectedRoute>} />
          <Route path="/admin/classrooms" element={<ProtectedRoute><ClassroomManagement /></ProtectedRoute>} />
          <Route path="/admin/exams" element={<ProtectedRoute><ExamManagement /></ProtectedRoute>} />
          <Route path="/admin/allocations" element={<ProtectedRoute><AllocationView /></ProtectedRoute>} />
          
          {/* Redirects */}
          <Route path="/dashboard" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="/students" element={<Navigate to="/admin/students" replace />} />
          <Route path="/classrooms" element={<Navigate to="/admin/classrooms" replace />} />
          <Route path="/exams" element={<Navigate to="/admin/exams" replace />} />
          <Route path="/allocations" element={<Navigate to="/admin/allocations" replace />} />
        </Routes>
      </main>

      <footer className="bg-gray-800 border-t border-gray-700 py-6 text-center text-gray-400 text-sm">
        &copy; 2026 SeatingOptima - Academic Seating Optimization Platform
      </footer>
    </div>
  );
}

export default App;
