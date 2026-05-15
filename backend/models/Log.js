const mongoose = require('mongoose');

const LogSchema = new mongoose.Schema({
  name: String,
  employeeId: String,
  department: String,
  shift: String,
  loginTime: { type: Date, default: null },
  logoutTime: { type: Date, default: null },
  status: { type: String, enum: ['active', 'completed'], default: 'active' }
}, { timestamps: true });

module.exports = mongoose.model('Log', LogSchema);