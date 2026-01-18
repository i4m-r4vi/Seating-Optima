import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, DoorOpen, Edit2, Trash2, Grid } from 'lucide-react';

const ClassroomManagement = () => {
  const [classrooms, setClassrooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ roomNumber: '', capacity: 0, rows: 0, columns: 0 });

  useEffect(() => {
    fetchClassrooms();
  }, []);

  const fetchClassrooms = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/classrooms`);
      setClassrooms(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.type === 'number' ? parseInt(e.target.value) : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Initialize layout grid (all seats available = 1)
      const layout = Array(formData.rows).fill(1).map(() => Array(formData.columns).fill(1));
      await axios.post(`${import.meta.env.VITE_API_URL}/classrooms`, { ...formData, layout });
      fetchClassrooms();
      setShowModal(false);
      setFormData({ roomNumber: '', capacity: 0, rows: 0, columns: 0 });
    } catch (err) {
      console.error(err);
    }
  };

  const deleteClassroom = async (id) => {
    if (window.confirm('Are you sure you want to delete this classroom?')) {
      try {
        await axios.delete(`${import.meta.env.VITE_API_URL}/classrooms/${id}`);
        fetchClassrooms();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Classroom Management</h1>
          <p className="text-gray-400 mt-1">Configure exam halls and seating layouts.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg font-medium transition-colors"
        >
          <Plus size={18} /> Add Classroom
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <p className="text-gray-400">Loading classrooms...</p>
        ) : classrooms.length === 0 ? (
          <p className="text-gray-400">No classrooms configured yet.</p>
        ) : classrooms.map((room) => (
          <div key={room._id} className="bg-gray-800 border border-gray-700 rounded-2xl p-6 hover:border-blue-500 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-blue-900/40 p-3 rounded-xl">
                <DoorOpen className="text-blue-400" size={24} />
              </div>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-white transition-all"><Edit2 size={16} /></button>
                <button onClick={() => deleteClassroom(room._id)} className="p-2 hover:bg-red-900/40 rounded-lg text-gray-400 hover:text-red-400 transition-all"><Trash2 size={16} /></button>
              </div>
            </div>
            <h3 className="text-xl font-bold mb-1">Room {room.roomNumber}</h3>
            <p className="text-gray-400 text-sm mb-4">Exam Hall Allocation Layout</p>
            
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-700">
              <div className="flex items-center gap-2">
                <Grid className="text-gray-500" size={16} />
                <span className="text-sm font-medium">{room.rows} × {room.columns} Grid</span>
              </div>
              <div className="flex items-center gap-2 text-right justify-end">
                <span className="text-sm font-bold text-green-400">{room.capacity}</span>
                <span className="text-sm text-gray-500">Seats</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-gray-800 border border-gray-700 rounded-3xl w-full max-w-md p-8 shadow-2xl">
            <h2 className="text-2xl font-bold mb-6">Setup New Classroom</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Room Number / Name</label>
                <input 
                  type="text" name="roomNumber" required
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.roomNumber} onChange={handleInputChange}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Total Capacity</label>
                <input 
                  type="number" name="capacity" required
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.capacity} onChange={handleInputChange}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Rows</label>
                  <input 
                    type="number" name="rows" required min="1"
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.rows} onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Columns</label>
                  <input 
                    type="number" name="columns" required min="1"
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.columns} onChange={handleInputChange}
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
                  Save Classroom
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClassroomManagement;
