const User = require('../models/User');
const Log = require('../models/Log'); // Import the new Log model

const loginUser = async (req, res) => {
  try {
    const { gmail, password } = req.body;
    const user = await User.findOne({ gmail: gmail.toLowerCase() }).select('+password');
    
    if (!user || !(await user.matchPassword(password))) { 
      return res.status(401).json({ message: 'Invalid Gmail or Password' });
    }

    // --- CLOSE PREVIOUS SESSIONS ---
    // If the user didn't logout properly before, close their old session now.
    await Log.updateMany(
      { employeeId: user.employeeId, logoutTime: null },
      { $set: { logoutTime: new Date(), status: 'completed' } }
    );

    // --- CREATE ACCESS LOG ENTRY ---
    // This stores the login event for the SuperAdmin dashboard
    await Log.create({
      name: user.name,
      employeeId: user.employeeId,
      department: user.department,
      shift: user.shift,
      loginTime: new Date(),
      status: 'active'
    });

    res.json({ 
      _id: user._id, 
      name: user.name, 
      gmail: user.gmail, 
      role: user.role, 
      department: user.department, 
      shift: user.shift, 
      employeeId: user.employeeId 
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// controllers/userController.js

const logoutUser = async (req, res) => {
  try {
    const { employeeId } = req.body;

    if (!employeeId) {
      return res.status(400).json({ message: "Employee ID is missing" });
    }

    // Use a Regex to find the ID regardless of Uppercase/Lowercase
    // And ensure we only update logs where logoutTime is currently null
    const searchCondition = { 
      employeeId: { $regex: new RegExp(`^${employeeId.trim()}$`, "i") }, 
      logoutTime: null 
    };
    console.log("Search condition:", searchCondition);

    const updatedLog = await Log.findOneAndUpdate(
      searchCondition, 
      { 
        $set: {
          logoutTime: new Date(), 
          status: 'completed' 
        }
      },
      { 
        sort: { createdAt: -1 }, // Get the most recent login
        new: true 
      } 
    );
    console.log("updatedLog result:", updatedLog);

    if (!updatedLog) {
      // Fallback: If no null logoutTime exists, just mark the last active one
      const fallbackLog = await Log.findOneAndUpdate(
        { employeeId: { $regex: new RegExp(`^${employeeId.trim()}$`, "i") }, status: 'active' },
        { logoutTime: new Date(), status: 'completed' },
        { sort: { createdAt: -1 } }
      );
      return res.status(200).json({ success: true, message: "Logout tracked", updatedLog: null, fallbackLog });
    }

    res.status(200).json({ success: true, message: "Logout tracked", updatedLog });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
const registerUser = async (req, res) => {
  try {
    const { name, dob, employeeId, gmail, password, department, role, shift } = req.body;
    await User.create({ name, dob, employeeId, gmail, password, department, role, shift });
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      return res.status(400).json({ message: `Duplicate: a user with this ${field} already exists.` });
    }
    res.status(400).json({ message: error.message });
  }
};

// New function for SuperAdmin Dashboard
const getAllAccessLogs = async (req, res) => {
  try {
    // Fetch all logs, newest first
    const logs = await Log.find().sort({ createdAt: -1 });
    res.status(200).json(logs);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch logs' });
  }
};

const getSupervisors = async (req, res) => {
  try {
    const { dept } = req.params;
    const query = { role: 'supervisor' };
    if (dept !== 'ALL') query.department = dept;
    const supervisors = await User.find(query).sort({ createdAt: -1 });
    res.status(200).json(supervisors);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch supervisors', error: error.message });
  }
};

const updateSupervisor = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, department, shift, password, gmail } = req.body;
    const user = await User.findById(id).select('+password');
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (name && name.trim()) user.name = name;
    if (shift && shift.trim()) user.shift = shift;
    if (department && department.trim()) user.department = department;
    if (gmail && gmail.trim()) user.gmail = gmail.toLowerCase();
    if (password && password.trim()) user.password = password;

    await user.save();
    res.status(200).json({ success: true, message: 'Updated successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { 
  loginUser, 
  logoutUser, 
  registerUser, 
  getSupervisors, 
  updateSupervisor, 
  getAllAccessLogs 
};