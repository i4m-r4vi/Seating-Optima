import React, { useState } from 'react';
import axios from 'axios';
import { Search, MapPin, ClipboardList, User, AlertCircle, Loader2 } from 'lucide-react';

const StudentSearch = () => {
  const [rollNumber, setRollNumber] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!rollNumber.trim()) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/allocations/search/${rollNumber}`);
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent tracking-tighter mb-4">
          Find Your Exam Room
        </h1>
        <p className="text-gray-400 text-lg">Enter your roll number to quickly locate your designated room.</p>
      </div>

      <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto mb-16">
        <div className="relative group">
          <input
            type="text"
            value={rollNumber}
            onChange={(e) => setRollNumber(e.target.value)}
            placeholder="e.g. CS2026101"
            className="w-full bg-gray-800 border-2 border-gray-700 rounded-3xl py-6 pl-8 pr-32 text-xl font-bold focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-gray-600"
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-3 top-3 bottom-3 bg-blue-600 hover:bg-blue-500 text-white px-8 rounded-2xl font-black transition-all flex items-center gap-2 group-hover:scale-[1.02] active:scale-95 disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Search size={22} />}
            <span>Search</span>
          </button>
        </div>
      </form>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-6 rounded-3xl flex items-center gap-4 max-w-2xl mx-auto animate-in fade-in zoom-in duration-300">
          <AlertCircle size={24} />
          <p className="font-bold">{error}</p>
        </div>
      )}

      {result && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-500 flex flex-col items-center">
          <div className="bg-gray-800/50 border border-gray-700 p-10 rounded-[40px] backdrop-blur-sm w-full max-w-3xl">
            <div className="flex flex-col items-center text-center gap-4 mb-10">
              <div className="p-4 bg-blue-600 rounded-3xl shadow-xl shadow-blue-500/20">
                <User className="text-white" size={32} />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-[0.2em] mb-2">Examination Portal</p>
                <h2 className="text-4xl font-black text-white leading-none">Hello, {result.studentName}</h2>
              </div>
            </div>

            <div className="flex flex-col items-center gap-6 w-full">
              {result.matches.length === 0 ? (
                <div className="col-span-full p-12 text-center border-2 border-dashed border-gray-700 rounded-3xl">
                  <p className="text-gray-500 italic">No allocations found for upcoming exams.</p>
                </div>
              ) : (
                result.matches.map((match, idx) => (
                  <div key={idx} className="bg-gray-900/80 border border-gray-800 p-6 rounded-3xl hover:border-blue-500/50 transition-colors group">
                    <div className="flex justify-between items-start mb-6">
                      <div className="p-2 bg-gray-800 rounded-xl group-hover:bg-blue-600 transition-colors">
                        <ClipboardList className="text-blue-400 group-hover:text-white" size={20} />
                      </div>
                      <span className="text-[10px] font-black bg-blue-600/10 text-blue-400 px-3 py-1 rounded-full uppercase">Scheduled</span>
                    </div>
                    <h3 className="text-xl font-bold mb-1">{match.examTitle}</h3>
                    <p className="text-gray-500 text-sm mb-6">{match.examSubject}</p>
                    
                    <div className="bg-gray-800/50 p-6 rounded-2xl flex items-center gap-4 border border-gray-700/50">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-500/20 rounded-lg">
                          <MapPin className="text-green-400" size={18} />
                        </div>
                        <span className="text-gray-400 font-bold">Room Number</span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-4xl font-black text-white">{match.roomNumber}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentSearch;
