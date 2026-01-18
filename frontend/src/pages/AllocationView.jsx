import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Grid, Download, Play, CheckCircle, AlertCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import Papa from 'papaparse';

const AllocationView = () => {
  const location = useLocation();
  const [allocations, setAllocations] = useState([]);
  const [exams, setExams] = useState([]);
  const [classrooms, setClassrooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedExam, setSelectedExam] = useState(location.state?.examId || '');
  const [selectedClassrooms, setSelectedClassrooms] = useState([]);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [allocRes, examRes, classRes] = await Promise.all([
        axios.get(`${import.meta.env.VITE_API_URL}/allocations`),
        axios.get(`${import.meta.env.VITE_API_URL}/exams`),
        axios.get(`${import.meta.env.VITE_API_URL}/classrooms`)
      ]);
      setAllocations(allocRes.data);
      setExams(examRes.data);
      setClassrooms(classRes.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleGenerate = async () => {
    if (!selectedExam || selectedClassrooms.length === 0) {
      alert('Please select an exam and at least one classroom.');
      return;
    }

    setGenerating(true);
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/allocations/generate`, {
        examId: selectedExam,
        classroomIds: selectedClassrooms
      });
      fetchData();
      setGenerating(false);
      alert('Seating allocation generated successfully!');
    } catch (err) {
      console.error(err);
      setGenerating(false);
      alert('Error generating allocation: ' + err.response?.data?.message || err.message);
    }
  };

  const toggleClassroom = (id) => {
    setSelectedClassrooms(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleDownload = (alloc) => {
    const data = alloc.assignments.map(a => ({
      'Roll Number': a.studentId?.rollNumber,
      'Student Name': a.studentId?.name,
      'Department': a.studentId?.department,
      'Subject': a.studentId?.subject,
      'Room': alloc.classroomId?.roomNumber,
      'Seat': a.seatNumber,
      'Row': a.row + 1,
      'Col': a.column + 1
    }));

    const csv = Papa.unparse(data);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `Seating_Plan_${alloc.classroomId?.roomNumber}_${alloc.examId?.title.replace(/\s+/g, '_')}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl font-bold">Seating Allocations</h1>
        <p className="text-gray-400 mt-1">Generate and visualize optimized seating arrangements.</p>
      </header>

      <div className="bg-gray-800 border border-gray-700 rounded-3xl p-8">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Play className="text-blue-400" size={20} /> Generate New Plan
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Select Exam</label>
            <select 
              className="w-full bg-gray-900 border border-gray-700 rounded-xl py-3 pl-4 focus:ring-2 focus:ring-blue-500 outline-none"
              value={selectedExam}
              onChange={(e) => setSelectedExam(e.target.value)}
            >
              <option value="">Choose an exam...</option>
              {exams.map(exam => (
                <option key={exam._id} value={exam._id}>{exam.title} ({exam.subject})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Select Classrooms</label>
            <div className="grid grid-cols-2 gap-3">
              {classrooms.map(room => (
                <button 
                  key={room._id}
                  onClick={() => toggleClassroom(room._id)}
                  className={`py-3 px-4 rounded-xl text-sm font-medium border transition-all ${
                    selectedClassrooms.includes(room._id) 
                    ? 'bg-blue-600 border-blue-500 text-white' 
                    : 'bg-gray-900 border-gray-700 text-gray-400 hover:border-gray-500'
                  }`}
                >
                  Room {room.roomNumber}
                </button>
              ))}
            </div>
          </div>
        </div>
        <button 
          onClick={handleGenerate}
          disabled={generating}
          className="mt-8 w-full bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
        >
          {generating ? 'Processing Algorithm...' : 'Instantly Generate Seating Plan'}
        </button>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Existing Plans</h2>
        {loading ? (
          <p className="text-gray-400">Loading allocations...</p>
        ) : allocations.length === 0 ? (
          <p className="text-gray-400">No allocations generated yet.</p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {allocations.map((alloc) => (
              <div key={alloc._id} className="bg-gray-800 border border-gray-700 rounded-2xl overflow-hidden hover:border-blue-500 transition-all">
                <div className="p-6 border-b border-gray-700 flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-lg">{alloc.examId?.title}</h3>
                    <p className="text-sm text-gray-400">Room {alloc.classroomId?.roomNumber} • {new Date(alloc.generatedDate).toLocaleDateString()}</p>
                  </div>
                  <button 
                    onClick={() => handleDownload(alloc)}
                    className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-blue-400 transition-colors"
                  >
                    <Download size={20} />
                  </button>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <CheckCircle size={16} className="text-green-400" />
                      <span className="font-bold text-white">{alloc.assignments?.length}</span> Students Placed
                    </div>
                    {alloc.unallocatedCount > 0 && (
                      <div className="flex items-center gap-2 text-sm text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
                        <AlertCircle size={14} />
                        <span>{alloc.unallocatedCount} Unallocated</span>
                      </div>
                    )}
                  </div>

                  {!alloc.classroomId?.rows || !alloc.classroomId?.columns ? (
                    <div className="bg-gray-900/50 rounded-xl p-8 border border-dashed border-gray-700 text-center">
                      <p className="text-gray-500 text-sm italic">Classroom layout data missing (0x0 grid)</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="grid gap-2" style={{ 
                        gridTemplateColumns: `repeat(${alloc.classroomId.columns}, minmax(0, 1fr))` 
                      }}>
                        {Array.from({ length: alloc.classroomId.rows * alloc.classroomId.columns }).map((_, idx) => {
                          const r = Math.floor(idx / alloc.classroomId.columns);
                          const c = idx % alloc.classroomId.columns;
                          const assignment = alloc.assignments.find(a => a.row === r && a.column === c);
                          return (
                            <div 
                              key={idx} 
                              className={`aspect-square rounded-lg shadow-sm border flex flex-col items-center justify-center p-1 transition-all group relative ${
                                assignment 
                                ? 'bg-blue-600/20 border-blue-500/50 text-blue-400' 
                                : 'bg-gray-900 border-gray-800 text-gray-700'
                              }`}
                            >
                              {assignment ? (
                                <>
                                  <span className="text-[10px] font-black leading-none">{assignment.studentId?.rollNumber}</span>
                                  <div className="absolute inset-0 bg-blue-600 rounded-lg opacity-0 transition-opacity flex items-center justify-center p-2 z-10 text-white text-[8px] font-bold text-center">
                                    {assignment.studentId?.name}
                                  </div>
                                </>
                              ) : (
                                <span className="text-[8px] font-medium opacity-20">{r+1}-{c+1}</span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                      
                      <div className="flex items-center gap-4 pt-4 text-[10px] font-bold uppercase tracking-widest text-gray-500 border-t border-gray-700/50">
                        <div className="flex items-center gap-1.5">
                          <div className="w-2.5 h-2.5 rounded bg-blue-600/40 border border-blue-500/50"></div>
                          <span>Occupied</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-2.5 h-2.5 rounded bg-gray-900 border border-gray-800"></div>
                          <span>Empty</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AllocationView;
