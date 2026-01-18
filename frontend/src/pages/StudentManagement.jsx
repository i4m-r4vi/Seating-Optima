import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { UserPlus, Search, Edit2, Trash2, Upload, AlertCircle } from 'lucide-react';
import Papa from 'papaparse';

const StudentManagement = () => {
  const fileInputRef = useRef(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [importing, setImporting] = useState(false);
  const [formData, setFormData] = useState({ rollNumber: '', name: '', department: '', subject: '' });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/students`);
      setStudents(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/students`, formData);
      fetchStudents();
      setShowModal(false);
      setFormData({ rollNumber: '', name: '', department: '', subject: '' });
    } catch (err) {
      console.error(err);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImporting(true);
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        try {
          await axios.post(`${import.meta.env.VITE_API_URL}/students/bulk`, { students: results.data });
          fetchStudents();
          alert(`Successfully imported ${results.data.length} students!`);
        } catch (err) {
          console.error(err);
          alert('Error importing students. Please check the CSV format.');
        } finally {
          setImporting(false);
          e.target.value = null; // Reset input
        }
      },
      error: (err) => {
        console.error(err);
        setImporting(false);
        alert('Error reading CSV file.');
      }
    });
  };

  const deleteStudent = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await axios.delete(`http://localhost:5000/api/students/${id}`);
        fetchStudents();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.rollNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileUpload} 
        accept=".csv" 
        className="hidden" 
      />
      
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Student Management</h1>
          <p className="text-gray-400 mt-1">Manage student records and bulk enrollments.</p>
        </div>
        <div className="flex gap-4">
          <button 
            disabled={importing}
            onClick={() => fileInputRef.current.click()}
            className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50"
          >
            <Upload size={18} /> {importing ? 'Importing...' : 'Import CSV'}
          </button>
          <button 
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg font-medium transition-colors"
          >
            <UserPlus size={18} /> Add Student
          </button>
        </div>
      </header>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
        <input 
          type="text" 
          placeholder="Search by name or roll number..."
          className="w-full bg-gray-800 border border-gray-700 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-700/50 text-gray-400 text-xs font-bold uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">Roll Number</th>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Department</th>
              <th className="px-6 py-4">Subject</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {loading ? (
              <tr><td colSpan="5" className="px-6 py-8 text-center text-gray-400">Loading students...</td></tr>
            ) : filteredStudents.length === 0 ? (
              <tr><td colSpan="5" className="px-6 py-8 text-center text-gray-400">No students found.</td></tr>
            ) : filteredStudents.map((student) => (
              <tr key={student._id} className="hover:bg-gray-700/30 transition-colors">
                <td className="px-6 py-4 font-mono text-blue-400">{student.rollNumber}</td>
                <td className="px-6 py-4 font-medium">{student.name}</td>
                <td className="px-6 py-4"><span className="bg-gray-700 px-2 py-1 rounded text-xs">{student.department}</span></td>
                <td className="px-6 py-4 text-gray-400">{student.subject}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="p-2 hover:bg-gray-600 rounded-lg text-gray-400 hover:text-white transition-all"><Edit2 size={16} /></button>
                    <button 
                      onClick={() => deleteStudent(student._id)}
                      className="p-2 hover:bg-red-900/40 rounded-lg text-gray-400 hover:text-red-400 transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-gray-800 border border-gray-700 rounded-3xl w-full max-w-md p-8 shadow-2xl">
            <h2 className="text-2xl font-bold mb-6">Add New Student</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Roll Number</label>
                <input 
                  type="text" name="rollNumber" required
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.rollNumber} onChange={handleInputChange}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
                <input 
                  type="text" name="name" required
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.name} onChange={handleInputChange}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Department</label>
                  <input 
                    type="text" name="department" required
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.department} onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Subject</label>
                  <input 
                    type="text" name="subject" required
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.subject} onChange={handleInputChange}
                  />
                </div>
              </div>
              <div className="flex gap-4 mt-8">
                <button 
                  type="button" onClick={() => setShowModal(false)}
                  className="flex-1 bg-gray-700 hover:bg-gray-600 py-3 rounded-xl font-bold transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-500 py-3 rounded-xl font-bold transition-colors"
                >
                  Save Student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentManagement;
