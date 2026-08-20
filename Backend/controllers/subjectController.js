const Subject = require('../models/Subject');

const createSubject = async (req, res) => {
    try {
        const { name, code, semester, description } = req.body;
        const subject = await Subject.create({
            name,
            code,
            semester,
            description
        });
        res.status(201).json({
            message: 'subject created successfully',
            subject
        });
    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: 'failed to create subject',
            error: err.message
        });
    }
}

const getSubjects = async (req, res) => {
    try {
        const subjects = await Subject.find();

        res.status(200).json({
            message: 'subjects fetched successfully',
            subjects
        });
    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: 'failed to find subject',
            error: err.message
        });
    }
}

const getSubjectById = async (req, res) => {
    try {
        const id = req.params.id;
        const subject = await Subject.findById(id);
        if (!subject) {
            return res.status(404).json({
                message: 'Subject not found'
            })
        }
        res.status(200).json({
            message: 'subject fetched successfully',
            subject
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: 'failed to fetch subject',
            error: err.message
        });
    }
}

const updateSubject = async (req, res) => {
    try {
        const id = req.params.id;
        const subject = await Subject.findByIdAndUpdate(id, req.body, { returnDocument: 'after', runValidators: true });
        if (!subject) {
            return res.status(404).json({
                message: 'Subject not found'
            })
        }
        res.status(200).json({
            message: 'subject updated successfully',
            subject
        });


    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: 'failed to delete subject',
            error: err.message
        });
    }
}

const deleteSubject = async (req, res) => {
    try {
        const id = req.params.id;
        const subject = await Subject.findByIdAndDelete(id);
        if (!subject) {
            return res.status(404).json({
                message: 'Subject not found'
            })
        }
        res.status(200).json({
            message: 'subject delete successfully',
            subject
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: 'failed to update subject',
            error: err.message
        });
    }
}

module.exports = {
    createSubject,
    getSubjects,
    getSubjectById,
    updateSubject,
    deleteSubject
}