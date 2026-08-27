const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const upload = require("../middleware/uploadMiddleware");
const resourceController = require('../controllers/resourceController');
router.post('/', authMiddleware, upload.single('file'), (req, res) => {
    resourceController.createResource(req, res);
});
router.get('/', (req, res) => {
    resourceController.getResources(req, res);
});

router.get('/:id', (req, res) => {
    resourceController.getResourceById(req, res);
});

router.put('/:id', authMiddleware, (req, res) => {
    resourceController.updateResource(req, res);
});

router.delete('/:id', authMiddleware, (req, res) => {
    resourceController.deleteResource(req, res);
});

module.exports = router;