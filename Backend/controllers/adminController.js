const Admin = require('../models/Admin');
const Subject = require('../models/Subject');
const Resource = require('../models/Resource');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const registerAdmin = async (req, res) => {
    try {
        const { userName, email, password, verificationCode } = req.body;
        const normalizeEmail = email.toLowerCase().trim();
        const existingAdmin = await Admin.findOne({ email: normalizeEmail });
        if (existingAdmin) {
            return res.status(409).json({
                message: 'email is already registered'
            });
        }
        if (verificationCode === process.env.ADMIN_VERIFICATION_CODE) {
            const hashedPassword = await bcrypt.hash(password, 10);
            const admin = await Admin.create({ userName, email: normalizeEmail, password: hashedPassword });
            res.status(201).json({
                message: 'admin created successfully',

            });
        } else {
            res.status(401).json({
                message: "you are not authorised"
            })
        }
    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: 'failed to create admin',
            error: err.message
        });
    }
}

const loginAdmin = async (req, res) => {
    try {
        console.log(req.body)
        const { email, password } = req.body;
        const normalizeEmail = email.toLowerCase().trim();
        const admin = await Admin.findOne({ email: normalizeEmail });
        if (admin) {
            const adminPassword = password.trim();
            const isMatch = await bcrypt.compare(adminPassword, admin.password);
            if (isMatch) {
                const token = jwt.sign(
                    {
                        id: admin._id,
                        email: admin.email,
                    },
                    process.env.JWT_SECRET,
                    {
                        expiresIn: "10min"
                    }
                )
                res.cookie("token", token, {
                    httpOnly: true,
                    maxAge: 10 * 60 * 1000
                });
                res.status(200).json({
                    message: 'login successfully'
                });
            } else {
                res.status(401).json({
                    message: 'invalid password plz try again'
                })
            }
        } else {
            res.status(401).json({
                message: 'email is not registered'
            })
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: 'failed to login'
        });
    }
}

const logoutAdmin = async (req, res) => {
    res.clearCookie('token', {
        httpOnly: true
    });
    res.status(200).json({
        message: 'logout successfully'
    });
}

const getDashboardStats = async (req, res) => {
    try {
        const totalSubjects = await Subject.countDocuments();
        const totalResources = await Resource.countDocuments();

        res.status(200).json({
            message: 'dashboard stats fetched successfully',
            stats: {
                totalSubjects,
                totalResources
            }
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: 'failed to fetch dashboard stats',
            error: err.message
        });
    }
};

module.exports = {
    registerAdmin,
    loginAdmin,
    logoutAdmin,
    getDashboardStats
}