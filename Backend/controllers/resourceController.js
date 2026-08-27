const Resource = require('../models/Resource');
const Subject = require('../models/Subject');
const createResource = async (req, res) => {
    try {
        const { title, description, type, subject } = req.body;

        const fileUrl = req.file
            ? req.file.path
            : null;

        const resource = await Resource.create({
            title,
            description,
            type,
            subject,
            fileUrl
        });

        res.status(201).json({
            message: "resource created successfully",
            resource
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "failed to create resource",
            error: err.message
        });
    }
};
const getResources = async (req, res) => {
    try {
        const { subject, type, semester } = req.query;
        let query = {};

        if (subject) {
            query.subject = subject;
        }
        if (type) {
            query.type = type;
        }
        if (semester) {
            const subjects = await Subject.find({ semester }).select('_id');

            const subjectIds = subjects.map(subject => subject._id);

            query.subject = { $in: subjectIds };
        }
        const resources = await Resource.find(query).populate('subject', 'name code semester');

        res.status(200).json({
            message: 'resources fetched successfully',
            resources
        });
    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: 'failed to find resources',
            error: err.message
        });
    }
}

const getResourceById = async (req, res) => {
    try {
        const id = req.params.id;
        const resource = await Resource.findById(id);
        if (!resource) {
            return res.status(404).json({
                message: 'resource not found'
            })
        }
        res.status(200).json({
            message: 'resource fetched successfully',
            resource
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: 'failed to fetch resource',
            error: err.message
        });
    }
}

const updateResource = async (req, res) => {
    try {
        const id = req.params.id;
        const resource = await Resource.findByIdAndUpdate(id, req.body, { returnDocument: 'after', runValidators: true });
        if (!resource) {
            return res.status(404).json({
                message: 'resource not found'
            })
        }
        res.status(200).json({
            message: 'resource updated successfully',
            resource
        });


    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: 'failed to delete resource',
            error: err.message
        });
    }
}

const deleteResource = async (req, res) => {
    try {
        const id = req.params.id;
        const resource = await Resource.findByIdAndDelete(id);
        if (!resource) {
            return res.status(404).json({
                message: 'resource not found'
            })
        }
        res.status(200).json({
            message: 'resource deleted successfully',
            resource
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: 'failed to delete resource',
            error: err.message
        });
    }
}

module.exports = {
    createResource,
    getResources,
    getResourceById,
    updateResource,
    deleteResource
}