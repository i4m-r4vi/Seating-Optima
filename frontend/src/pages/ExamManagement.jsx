import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, Clock, BookOpen, Layers, Plus, Edit2, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ExamManagement = () => {
  const navigate = useNavigate();
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [formData, setFormData] = useState({ 
    title: '', subject: '', date: '', startTime: '', endTime: '', departments: [] 
  });

  useEffect(() => {
    fetchExams();
  }, []);

  const fetchExams = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/exams`);
      setExams(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleDeptChange = (e) => {
    const depts = e.target.value.split(',').map(d => d.trim());
    setFormData({ ...formData, departments: depts });
  };

  const handleEditClick = (exam) => {
    setFormData({
      title: exam.title,
      subject: exam.subject,
      date: exam.date.split('T')[0], // Extract date part for input
      startTime: exam.startTime,
      endTime: exam.endTime,
      departments: exam.departments
    });
    setCurrentId(exam._id);
    setIsEditing(true);
    setShowModal(true);
  };

  const deleteExam = async (id) => {
    if (window.confirm('Are you sure you want to delete this exam?')) {
      try {
        await axios.delete(`${import.meta.env.VITE_API_URL}/exams/${id}`);
        fetchExams();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await axios.put(`${import.meta.env.VITE_API_URL}/exams/${currentId}`, formData);
      } else {
        await axios.post(`${import.meta.env.VITE_API_URL}/exams`, formData);
      }
      fetchExams();
      closeModal();
    } catch (err) {
      console.error(err);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setCurrentId(null);
    setFormData({ title: '', subject: '', date: '', startTime: '', endTime: '', departments: [] });
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Exam Management</h1>
          <p className="text-gray-400 mt-1">Schedule exams and manage academic sessions.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg font-medium transition-colors"
        >
          <Plus size={18} /> Schedule Exam
        </button>
      </header>

      <div className="space-y-4">
        {loading ? (
          <p className="text-gray-400">Loading exams...</p>
        ) : exams.length === 0 ? (
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-12 text-center">
            <Calendar className="mx-auto text-gray-600 mb-4" size={48} />
            <p className="text-gray-400">No exams scheduled yet.</p>
          </div>
        ) : exams.map((exam) => (
          <div key={exam._id} className="bg-gray-800 border border-gray-700 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-blue-500 transition-all">
            <div className="flex items-center gap-4">
              <div className="bg-purple-900/30 p-4 rounded-2xl">
                <BookOpen className="text-purple-400" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold">{exam.title}</h3>
                <p className="text-gray-400 text-sm">{exam.subject}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-8">
              <div className="flex items-center gap-2 text-gray-400">
                <Calendar size={18} className="text-blue-400" />
                <span className="text-sm font-medium">{new Date(exam.date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Clock size={18} className="text-green-400" />
                <span className="text-sm font-medium">{exam.startTime} - {exam.endTime}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Layers size={18} className="text-yellow-400" />
                <div className="flex gap-1">
                  {exam.departments.map(dept => (
                    <span key={dept} className="bg-gray-700 px-2 py-0.5 rounded text-xs">{dept}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                exam.status === 'scheduled' ? 'bg-blue-900/30 text-blue-400' : 'bg-green-900/30 text-green-400'
              }`}>
                {exam.status}
              </span>
              <div className="flex bg-gray-700/50 rounded-xl p-1 border border-gray-600">
                <button 
                  onClick={() => navigate('/allocations', { state: { examId: exam._id } })}
                  className="px-3 py-1.5 text-blue-400 hover:bg-blue-400/10 rounded-lg text-sm font-bold transition-all"
                >
                  Manage
                </button>
                <div className="w-[1px] bg-gray-600 mx-1"></div>
                <button 
                  onClick={() => handleEditClick(exam)}
                  className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-600 rounded-lg transition-all"
                >
                  <Edit2 size={16} />
                </button>
                <button 
                  onClick={() => deleteExam(exam._id)}
                  className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-gray-800 border border-gray-700 rounded-3xl w-full max-w-lg p-8 shadow-2xl">
            <h2 className="text-2xl font-bold mb-6">{isEditing ? 'Edit Exam' : 'Schedule New Exam'}</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-400 mb-1">Exam Title</label>
                  <input 
                    type="text" name="title" required
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. End Semester Theory Exams"
                    value={formData.title} onChange={handleInputChange}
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
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Date</label>
                  <input 
                    type="date" name="date" required
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.date} onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Start Time</label>
                  <input 
                    type="time" name="startTime" required
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.startTime} onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">End Time</label>
                  <input 
                    type="time" name="endTime" required
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.endTime} onChange={handleInputChange}
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-400 mb-1">Departments (Comma separated)</label>
                  <input 
                    type="text" required
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="CSE, EEE, MECH"
                    value={formData.departments.join(', ')}
                    onChange={handleDeptChange}
                  />
                </div>
              </div>
              <div className="flex gap-4 mt-8">
                <button 
                  type="button" onClick={closeModal}
                  className="flex-1 bg-gray-700 hover:bg-gray-600 py-3 rounded-xl font-bold transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-500 py-3 rounded-xl font-bold transition-colors"
                >
                  {isEditing ? 'Update Exam' : 'Schedule Exam'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamManagement;
