const Student = require('../models/Student');
const Classroom = require('../models/Classroom');
const Exam = require('../models/Exam');
const Allocation = require('../models/Allocation');

exports.getDashboardStats = async (req, res) => {
  try {
    const [studentCount, classroomCount, examCount, allocationCount, recentExams] = await Promise.all([
      Student.countDocuments(),
      Classroom.countDocuments(),
      Exam.countDocuments({ status: 'scheduled' }),
      Allocation.countDocuments(),
      Exam.find().sort({ date: -1, createdAt: -1 }).limit(5)
    ]);

    res.json({
      studentCount,
      classroomCount,
      examCount,
      allocationCount,
      recentExams
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
