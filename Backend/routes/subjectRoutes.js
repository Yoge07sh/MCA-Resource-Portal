const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware')
const subjectController = require('../controllers/subjectController');
router.post('/', authMiddleware, (req, res) => {
    subjectController.createSubject(req, res);
});

router.get('/', (req, res) => {
    subjectController.getSubjects(req, res);
});

router.get('/:id', (req, res) => {
    subjectController.getSubjectById(req, res);
});

router.put('/:id', authMiddleware, (req, res) => {
    subjectController.updateSubject(req, res);
});

router.delete('/:id', authMiddleware, (req, res) => {
    subjectController.deleteSubject(req, res);
});

module.exports = router;