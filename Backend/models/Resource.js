const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            trim: true
        },
        type: {
            type: String,
            required: true
        },
        subject: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Subject',
            required: true
        },
        fileUrl: {
            type: String
        }
    },
    {
        timestamps: true
    }
);
const Resource = mongoose.model('Resource', resourceSchema);
module.exports = Resource;