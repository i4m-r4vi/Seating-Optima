const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  rollNumber: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  department: { type: String, required: true },
  subject: { type: String, required: true },
  category: { type: String }, // General, Special Needs, etc.
  specialRequirements: { type: String },
  academicYear: { type: Number },
  session: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
