// routes/userRoutes.js
const express = require('express');
const router = express.Router();

// 1. IMPORT logoutUser (It was missing from your imports)
const { 
  loginUser, 
  logoutUser,       // Added this
  registerUser,   
  getSupervisors,
  updateSupervisor,
  getAllAccessLogs
} = require('../controller/userController'); 

// --- AUTH ROUTES ---
router.post('/login', loginUser);
router.post('/register', registerUser);

// 2. REGISTER THE LOGOUT ROUTE (This was missing entirely)
// This matches your axios.post('.../api/users/logout') call
router.post('/logout', logoutUser); 

// --- DATA ROUTES ---
router.get('/supervisors/:dept', getSupervisors);
router.put('/update/:id', updateSupervisor); 
router.get('/all-access-logs', getAllAccessLogs);

module.exports = router;