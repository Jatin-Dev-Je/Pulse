const express = require('express');
const router = express.Router();
const pdfController = require('../controllers/pdf');
const { protect } = require('../middleware/auth');
const { upload } = require('../config/storage');

// All routes are protected
router.use(protect);

// Upload a new PDF
router.post('/upload', upload.single('file'), pdfController.uploadPdf);

// Get all user's documents
router.get('/list', pdfController.getDocuments);

// Get a single document by ID
router.get('/:id', pdfController.getDocument);

// Get document content by page
router.get('/:id/content', pdfController.getDocumentContent);

// Update document title
router.put('/:id', pdfController.updateDocument);

// Delete a document
router.delete('/:id', pdfController.deleteDocument);

module.exports = router;