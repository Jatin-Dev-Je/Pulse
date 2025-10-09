const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    documentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Document',
      default: null,
    },
    title: {
      type: String,
      default: 'New Chat',
      trim: true,
    },
    messages: [
      {
        role: {
          type: String,
          enum: ['system', 'user', 'assistant'],
          required: true,
        },
        content: {
          type: String,
          required: true,
        },
        timestamp: {
          type: Date,
          default: Date.now,
        },
        // For citations and sources
        references: [
          {
            pageNumber: Number,
            text: String,
          },
        ],
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Method to add a message to the chat
chatSchema.methods.addMessage = function (role, content, references = []) {
  this.messages.push({
    role,
    content,
    timestamp: new Date(),
    references,
  });
  
  // Update the title based on the first user message if it's a new chat
  if (this.title === 'New Chat' && role === 'user' && this.messages.length <= 2) {
    this.title = content.substring(0, 30) + (content.length > 30 ? '...' : '');
  }
  
  return this;
};

const Chat = mongoose.model('Chat', chatSchema);

module.exports = Chat;