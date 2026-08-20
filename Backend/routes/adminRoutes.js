const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/register', (req, res) => {
    adminController.registerAdmin(req, res);
});

router.post('/login', (req, res) => {
    adminController.loginAdmin(req, res);
});

router.post('/logout', (req, res) => {
    adminController.logoutAdmin(req, res);
});

router.get('/dashboard', authMiddleware, (req, res) => {
    adminController.getDashboardStats(req, res);
})




module.exports = router;