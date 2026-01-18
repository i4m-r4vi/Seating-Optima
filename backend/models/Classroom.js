const mongoose = require('mongoose');

const classroomSchema = new mongoose.Schema({
  roomNumber: { type: String, required: true, unique: true },
  capacity: { type: Number, required: true },
  rows: { type: Number, required: true },
  columns: { type: Number, required: true },
  layout: [[{ type: Number, default: 0 }]] // 2D array: 0 = empty, 1 = seat available, -1 = blocked
}, { timestamps: true });

module.exports = mongoose.model('Classroom', classroomSchema);
