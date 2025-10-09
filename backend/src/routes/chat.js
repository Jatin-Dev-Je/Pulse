const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chat');
const { protect } = require('../middleware/auth');

// All routes are protected
router.use(protect);

// Send a chat message
router.post('/message', chatController.sendMessage);

// Get all user's chat sessions
router.get('/sessions', chatController.getChatSessions);

// Create a new chat session
router.post('/session', chatController.createChatSession);

// Get a specific chat session
router.get('/:sessionId', chatController.getChatSession);

// Delete a chat session
router.delete('/:sessionId', chatController.deleteChatSession);

module.exports = router;