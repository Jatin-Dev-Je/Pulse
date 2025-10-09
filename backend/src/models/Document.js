const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Document title is required'],
      trim: true,
    },
    fileName: {
      type: String,
      required: [true, 'File name is required'],
    },
    fileUrl: {
      type: String,
      required: [true, 'File URL is required'],
    },
    fileSize: {
      type: Number,
      required: [true, 'File size is required'],
    },
    pages: {
      type: Number,
      default: 0,
    },
    isProcessed: {
      type: Boolean,
      default: false,
    },
    processingStatus: {
      type: String,
      enum: ['pending', 'processing', 'completed', 'failed'],
      default: 'pending',
    },
    extractedText: [
      {
        page: Number,
        text: String,
      },
    ],
    structure: {
      chapters: [
        {
          title: String,
          pageStart: Number,
          pageEnd: Number,
        },
      ],
      sections: [
        {
          title: String,
          pageStart: Number,
          pageEnd: Number,
          chapterIndex: Number,
        },
      ],
    },
    embeddings: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    lastOpened: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Create an index for searching documents by title and content
documentSchema.index({ title: 'text' });

const Document = mongoose.model('Document', documentSchema);

module.exports = Document;