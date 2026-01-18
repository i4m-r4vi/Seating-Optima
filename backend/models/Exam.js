const mongoose = require('mongoose');

const examSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: Date, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  subject: { type: String, required: true },
  departments: [{ type: String }],
  description: { type: String },
  status: { type: String, enum: ['scheduled', 'in-progress', 'completed'], default: 'scheduled' }
}, { timestamps: true });

module.exports = mongoose.model('Exam', examSchema);
