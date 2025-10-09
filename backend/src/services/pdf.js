const Document = require('../models/Document');
const fs = require('fs');
const path = require('path');
const { PDFDocument } = require('pdf-lib');
const { createWorker } = require('tesseract.js');
const { openaiApiKey } = require('../config/env');
const { OpenAI } = require('openai');

const openai = new OpenAI({
  apiKey: openaiApiKey,
});

// Process a PDF file
exports.processPdf = async (documentId, filePath) => {
  try {
    const document = await Document.findById(documentId);

    if (!document) {
      throw new Error(`Document not found with ID: ${documentId}`);
    }

    // Update processing status
    document.processingStatus = 'processing';
    await document.save();

    // Read the PDF file
    const pdfBytes = fs.readFileSync(filePath);
    const pdfDoc = await PDFDocument.load(pdfBytes);
    const pageCount = pdfDoc.getPageCount();

    // Update document with page count
    document.pages = pageCount;
    await document.save();

    // Extract text from each page
    const extractedText = [];
    const worker = await createWorker();

    for (let i = 0; i < pageCount; i++) {
      const pageIndex = i;
      const pageNum = i + 1;
      
      try {
        // Extract page as an image
        const pngBytes = await pdfDoc.getPage(pageIndex).render({
          scale: 1.5, // Higher scale for better quality
        }).toBuffer();
        
        // Recognize text from image using OCR
        const { data } = await worker.recognize(pngBytes);
        
        // Store the extracted text
        extractedText.push({
          page: pageNum,
          text: data.text,
        });
        
        // Update progress
        if (pageNum % 5 === 0 || pageNum === pageCount) {
          document.extractedText = extractedText;
          document.processingStatus = 'processing';
          document.isProcessed = false;
          await document.save();
        }
      } catch (error) {
        console.error(`Error processing page ${pageNum}:`, error);
        extractedText.push({
          page: pageNum,
          text: `[Error extracting text from page ${pageNum}]`,
        });
      }
    }
    
    // Release OCR worker resources
    await worker.terminate();

    // Extract document structure using AI
    try {
      // Analyze the first few pages to identify structure
      const firstPagesText = extractedText
        .slice(0, Math.min(5, extractedText.length))
        .map((page) => page.text)
        .join('\n\n');

      const response = await openai.chat.completions.create({
        model: 'gpt-4o',
        messages: [
          {
            role: 'system',
            content: 'You are a document structure analyzer. Extract the document structure including chapters and sections from the provided PDF text. Return the result as JSON.',
          },
          {
            role: 'user',
            content: `Analyze this document text and identify the structure (chapters and sections). Return as a JSON with this structure: { "chapters": [{"title": "Chapter Title", "pageStart": 1, "pageEnd": 10}], "sections": [{"title": "Section Title", "pageStart": 1, "pageEnd": 5, "chapterIndex": 0}] }. Here's the document text:\n\n${firstPagesText}`,
          },
        ],
        temperature: 0.3,
        max_tokens: 1000,
      });

      const structureText = response.choices[0].message.content;
      let structure;
      
      try {
        // Extract JSON from response
        const jsonMatch = structureText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          structure = JSON.parse(jsonMatch[0]);
        } else {
          throw new Error('No valid JSON found in the response');
        }
      } catch (jsonError) {
        console.error('Error parsing document structure JSON:', jsonError);
        structure = { chapters: [], sections: [] };
      }

      document.structure = structure;
    } catch (aiError) {
      console.error('Error analyzing document structure with AI:', aiError);
      document.structure = { chapters: [], sections: [] };
    }

    // Mark document as processed
    document.extractedText = extractedText;
    document.isProcessed = true;
    document.processingStatus = 'completed';
    await document.save();

    return document;
  } catch (error) {
    console.error(`Error processing PDF ${documentId}:`, error);
    
    // Update document status to failed
    await Document.findByIdAndUpdate(documentId, {
      processingStatus: 'failed',
      isProcessed: false,
    });
    
    throw error;
  }
};