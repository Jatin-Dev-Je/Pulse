const Chat = require('../models/Chat');
const Document = require('../models/Document');
const aiService = require('../services/ai');
const { catchAsync } = require('../utils/errors');

// @desc    Send a chat message
// @route   POST /api/chat/message
// @access  Private
exports.sendMessage = catchAsync(async (req, res) => {
  const { sessionId, content, documentId } = req.body;

  if (!content) {
    return res.status(400).json({
      success: false,
      message: 'Message content is required',
    });
  }

  // Find or create chat session
  let chat;
  if (sessionId) {
    chat = await Chat.findOne({
      _id: sessionId,
      userId: req.user.id,
    });

    if (!chat) {
      return res.status(404).json({
        success: false,
        message: 'Chat session not found',
      });
    }
  } else {
    // Create new chat session
    chat = await Chat.create({
      userId: req.user.id,
      documentId: documentId || null,
      title: content.substring(0, 30) + (content.length > 30 ? '...' : ''),
    });
  }

  // Add user message to chat
  chat.addMessage('user', content);
  await chat.save();

  // Process message with AI service
  const response = await aiService.processChatMessage(content, chat.documentId);

  // Add assistant message to chat
  chat.addMessage('assistant', response.content, response.references);
  await chat.save();

  res.status(200).json({
    success: true,
    message: {
      sessionId: chat._id,
      content: response.content,
      role: 'assistant',
      references: response.references,
      timestamp: new Date(),
    },
  });
});

// @desc    Get all user's chat sessions
// @route   GET /api/chat/sessions
// @access  Private
exports.getChatSessions = catchAsync(async (req, res) => {
  const chatSessions = await Chat.find({ userId: req.user.id })
    .sort({ updatedAt: -1 })
    .select('_id title documentId updatedAt createdAt')
    .populate('documentId', 'title');

  res.status(200).json({
    success: true,
    count: chatSessions.length,
    sessions: chatSessions.map((chat) => ({
      id: chat._id,
      title: chat.title,
      document: chat.documentId
        ? { id: chat.documentId._id, title: chat.documentId.title }
        : null,
      updatedAt: chat.updatedAt,
      createdAt: chat.createdAt,
    })),
  });
});

// @desc    Create a new chat session
// @route   POST /api/chat/session
// @access  Private
exports.createChatSession = catchAsync(async (req, res) => {
  const { documentId, title = 'New Chat' } = req.body;

  // If documentId is provided, verify it exists and belongs to user
  if (documentId) {
    const document = await Document.findOne({
      _id: documentId,
      userId: req.user.id,
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        message: 'Document not found',
      });
    }
  }

  // Create new chat session
  const chat = await Chat.create({
    userId: req.user.id,
    documentId: documentId || null,
    title,
  });

  // Add system message if document is provided
  if (documentId) {
    chat.addMessage(
      'system',
      'This chat is connected to a document. You can ask questions about the document content.'
    );
    await chat.save();
  }

  res.status(201).json({
    success: true,
    session: {
      id: chat._id,
      title: chat.title,
      documentId: chat.documentId,
      createdAt: chat.createdAt,
    },
  });
});

// @desc    Get a specific chat session
// @route   GET /api/chat/:sessionId
// @access  Private
exports.getChatSession = catchAsync(async (req, res) => {
  const chat = await Chat.findOne({
    _id: req.params.sessionId,
    userId: req.user.id,
  }).populate('documentId', 'title');

  if (!chat) {
    return res.status(404).json({
      success: false,
      message: 'Chat session not found',
    });
  }

  res.status(200).json({
    success: true,
    session: {
      id: chat._id,
      title: chat.title,
      document: chat.documentId
        ? { id: chat.documentId._id, title: chat.documentId.title }
        : null,
      messages: chat.messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
        timestamp: msg.timestamp,
        references: msg.references || [],
      })),
      createdAt: chat.createdAt,
      updatedAt: chat.updatedAt,
    },
  });
});

// @desc    Delete a chat session
// @route   DELETE /api/chat/:sessionId
// @access  Private
exports.deleteChatSession = catchAsync(async (req, res) => {
  const chat = await Chat.findOne({
    _id: req.params.sessionId,
    userId: req.user.id,
  });

  if (!chat) {
    return res.status(404).json({
      success: false,
      message: 'Chat session not found',
    });
  }

  await chat.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Chat session deleted successfully',
  });
});