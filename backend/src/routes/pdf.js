const express = require('express');
const router = express.Router();
const pdfController = require('../controllers/pdf');
const { protect } = require('../middleware/auth');
const { upload } = require('../config/storage');
const { cacheResponse } = require('../middleware/cache');

// All routes are protected
router.use(protect);

// Upload a new PDF
router.post('/upload', upload.single('file'), pdfController.uploadPdf);

// Get all user's documents (cache for 5 minutes)
router.get('/list', cacheResponse(300), pdfController.getDocuments);

// Get a single document by ID (cache for 10 minutes)
router.get('/:id', cacheResponse(600), pdfController.getDocument);

// Get document content by page (cache for 1 hour)
router.get('/:id/content', cacheResponse(3600), pdfController.getDocumentContent);

// Update document title
router.put('/:id', pdfController.updateDocument);

// Delete a document
router.delete('/:id', pdfController.deleteDocument);

module.exports = router;