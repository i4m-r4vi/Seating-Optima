const mongoose = require('mongoose');

const allocationSchema = new mongoose.Schema({
  examId: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam', required: true },
  classroomId: { type: mongoose.Schema.Types.ObjectId, ref: 'Classroom', required: true },
  assignments: [{
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    row: { type: Number, required: true },
    column: { type: Number, required: true },
    seatNumber: { type: String }
  }],
  unallocatedCount: { type: Number, default: 0 },
  generatedDate: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Allocation', allocationSchema);
