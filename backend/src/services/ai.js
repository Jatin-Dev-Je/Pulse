const { OpenAI } = require('openai');
const { openaiApiKey } = require('../config/env');
const Document = require('../models/Document');

const openai = new OpenAI({
  apiKey: openaiApiKey,
});

// Generate embeddings for a text
exports.generateEmbeddings = async (text) => {
  try {
    const response = await openai.embeddings.create({
      model: 'text-embedding-3-small',
      input: text,
      encoding_format: 'float',
    });
    
    return response.data[0].embedding;
  } catch (error) {
    console.error('Error generating embeddings:', error);
    throw error;
  }
};

// Generate quiz questions based on document content
exports.generateQuiz = async (documentId, settings) => {
  try {
    const document = await Document.findById(documentId);
    
    if (!document || !document.isProcessed) {
      throw new Error('Document not found or not fully processed');
    }
    
    // Extract text from the document
    let documentText = document.extractedText
      .map((page) => page.text)
      .join('\n\n');
    
    // Limit the text if it's too long
    if (documentText.length > 8000) {
      documentText = documentText.substring(0, 8000);
    }

    const { topic = 'general', difficulty = 'medium', questionCount = 5 } = settings;
    
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: `You are a quiz generator. Create ${questionCount} quiz questions about the document provided. 
                    Each question should have a clear answer based on the document content.
                    Make the questions ${difficulty} difficulty.
                    ${topic !== 'general' ? `Focus on the topic: ${topic}` : ''}`,
        },
        {
          role: 'user',
          content: `Generate a quiz based on this document content: ${documentText}`,
        },
      ],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    });
    
    const quizData = JSON.parse(response.choices[0].message.content);
    return quizData.questions || [];
  } catch (error) {
    console.error('Error generating quiz:', error);
    throw error;
  }
};

// Process chat message with document context
exports.processChatMessage = async (message, documentId = null) => {
  try {
    let context = '';
    let references = [];
    
    // If document ID is provided, fetch relevant content
    if (documentId) {
      const document = await Document.findById(documentId);
      
      if (!document || !document.isProcessed) {
        throw new Error('Document not found or not fully processed');
      }
      
      // Use document content as context
      // In a real implementation, this would use vector similarity search
      // to find the most relevant sections based on the query
      context = document.extractedText
        .slice(0, 3) // Just use first 3 pages as example
        .map((page) => `Page ${page.page}: ${page.text}`)
        .join('\n\n');
      
      references = document.extractedText
        .slice(0, 3)
        .map((page) => ({ pageNumber: page.page, text: page.text.substring(0, 100) + '...' }));
    }
    
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: `You are an educational AI assistant helping a student understand document content.
                    ${context ? 'Use the provided document context to answer questions.' : 'Answer based on your general knowledge.'}
                    Always provide accurate, helpful responses.`,
        },
        {
          role: 'user',
          content: message,
        },
        ...(context ? [{ role: 'assistant', content: `Here's some relevant document context:\n\n${context}` }] : []),
      ],
      temperature: 0.5,
    });
    
    return {
      content: response.choices[0].message.content,
      references,
    };
  } catch (error) {
    console.error('Error processing chat message:', error);
    throw error;
  }
};