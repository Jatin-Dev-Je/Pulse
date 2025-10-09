const Document = require('../models/Document');
const { catchAsync } = require('../utils/errors');
const { upload, uploadDir } = require('../config/storage');
const path = require('path');
const fs = require('fs');
const pdfService = require('../services/pdf');
const { clearCache } = require('../middleware/cache');

// @desc    Upload a PDF document
// @route   POST /api/pdf/upload
// @access  Private
exports.uploadPdf = catchAsync(async (req, res) => {
  // Upload middleware is applied at the route level
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: 'No file uploaded',
    });
  }

  const { title } = req.body;
  const { filename, size, path: filePath } = req.file;

  // Create document record
  const document = await Document.create({
    userId: req.user.id,
    title: title || filename.split('.')[0], // Use filename as title if not provided
    fileName: filename,
    fileUrl: `/uploads/${filename}`,
    fileSize: size,
    processingStatus: 'pending',
  });

  // Start processing in the background
  pdfService
    .processPdf(document._id, filePath)
    .then(() => console.log(`PDF ${document._id} processed successfully`))
    .catch((err) => console.error(`Error processing PDF ${document._id}:`, err));

  res.status(201).json({
    success: true,
    document: {
      id: document._id,
      title: document.title,
      fileName: document.fileName,
      fileUrl: document.fileUrl,
      fileSize: document.fileSize,
      processingStatus: document.processingStatus,
      createdAt: document.createdAt,
    },
  });
});

// @desc    Get all user's documents
// @route   GET /api/pdf/list
// @access  Private
exports.getDocuments = catchAsync(async (req, res) => {
  const documents = await Document.find({ userId: req.user.id }).sort({ lastOpened: -1, createdAt: -1 });

  res.status(200).json({
    success: true,
    count: documents.length,
    documents: documents.map((doc) => ({
      id: doc._id,
      title: doc.title,
      fileName: doc.fileName,
      fileUrl: doc.fileUrl,
      fileSize: doc.fileSize,
      pages: doc.pages,
      isProcessed: doc.isProcessed,
      processingStatus: doc.processingStatus,
      lastOpened: doc.lastOpened,
      createdAt: doc.createdAt,
    })),
  });
});

// @desc    Get a single document by ID
// @route   GET /api/pdf/:id
// @access  Private
exports.getDocument = catchAsync(async (req, res) => {
  const document = await Document.findOne({
    _id: req.params.id,
    userId: req.user.id,
  });

  if (!document) {
    return res.status(404).json({
      success: false,
      message: 'Document not found',
    });
  }

  // Update last opened timestamp
  document.lastOpened = new Date();
  await document.save();

  res.status(200).json({
    success: true,
    document: {
      id: document._id,
      title: document.title,
      fileName: document.fileName,
      fileUrl: document.fileUrl,
      fileSize: document.fileSize,
      pages: document.pages,
      isProcessed: document.isProcessed,
      processingStatus: document.processingStatus,
      structure: document.structure,
      lastOpened: document.lastOpened,
      createdAt: document.createdAt,
    },
  });
});

// @desc    Get document content by page
// @route   GET /api/pdf/:id/content
// @access  Private
exports.getDocumentContent = catchAsync(async (req, res) => {
  const { page } = req.query;
  const pageNum = parseInt(page, 10) || 1;

  const document = await Document.findOne({
    _id: req.params.id,
    userId: req.user.id,
  });

  if (!document) {
    return res.status(404).json({
      success: false,
      message: 'Document not found',
    });
  }

  if (!document.isProcessed) {
    return res.status(400).json({
      success: false,
      message: 'Document is still being processed',
      status: document.processingStatus,
    });
  }

  // Get content for requested page
  const pageContent = document.extractedText.find((p) => p.page === pageNum);

  if (!pageContent) {
    return res.status(404).json({
      success: false,
      message: `Page ${pageNum} not found in the document`,
    });
  }

  res.status(200).json({
    success: true,
    page: pageNum,
    totalPages: document.pages,
    content: pageContent.text,
  });
});

// @desc    Delete a document
// @route   DELETE /api/pdf/:id
// @access  Private
exports.deleteDocument = catchAsync(async (req, res) => {
  const document = await Document.findOne({
    _id: req.params.id,
    userId: req.user.id,
  });

  if (!document) {
    return res.status(404).json({
      success: false,
      message: 'Document not found',
    });
  }

  // Delete file from storage
  const filePath = path.join(uploadDir, document.fileName);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }

  // Delete document from database
  await document.deleteOne();
  
  // Clear related cache
  await clearCache(`api:/api/pdf/${req.params.id}*`);
  await clearCache(`api:/api/pdf/list*`);

  res.status(200).json({
    success: true,
    message: 'Document deleted successfully',
  });
});

// @desc    Update document title
// @route   PUT /api/pdf/:id
// @access  Private
exports.updateDocument = catchAsync(async (req, res) => {
  const { title } = req.body;

  const document = await Document.findOne({
    _id: req.params.id,
    userId: req.user.id,
  });

  if (!document) {
    return res.status(404).json({
      success: false,
      message: 'Document not found',
    });
  }

  // Update document title
  if (title) {
    document.title = title;
    await document.save();
    
    // Clear related cache
    await clearCache(`api:/api/pdf/${req.params.id}*`);
    await clearCache(`api:/api/pdf/list*`);
  }

  res.status(200).json({
    success: true,
    document: {
      id: document._id,
      title: document.title,
    },
  });
});