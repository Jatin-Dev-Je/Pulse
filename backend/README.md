# Pulse Backend

This is the backend API for the Pulse Educational Platform, designed to help students revise from coursebooks using PDFs, AI-generated quizzes, and intelligent chat.

## Features

- User authentication and authorization
- PDF document management and text extraction
- AI-powered quiz generation based on document content
- Context-aware chat with document references
- Progress tracking

## Tech Stack

- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **MongoDB**: Database
- **OpenAI API**: For AI features
- **JWT**: Authentication
- **Tesseract.js**: OCR for PDF text extraction

## Project Structure

```
backend/
├── src/
│   ├── config/        # Configuration files
│   ├── controllers/   # Route controllers
│   ├── middleware/    # Custom middleware
│   ├── models/        # Database models
│   ├── routes/        # API routes
│   ├── services/      # Business logic
│   ├── utils/         # Utility functions
│   └── app.js         # Express app setup
├── .env               # Environment variables
├── package.json       # Dependencies
└── server.js          # Entry point
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/password` - Change password

### PDF Management
- `POST /api/pdf/upload` - Upload a new PDF
- `GET /api/pdf/list` - Get user's PDF list
- `GET /api/pdf/:id` - Get PDF details
- `GET /api/pdf/:id/content` - Get PDF content by page
- `PUT /api/pdf/:id` - Update PDF title
- `DELETE /api/pdf/:id` - Delete a PDF

### Quiz Management
- `POST /api/quiz/generate` - Generate a new quiz
- `GET /api/quiz/list` - Get user's quiz history
- `GET /api/quiz/:id` - Get quiz details
- `POST /api/quiz/:id/submit` - Submit quiz answers
- `GET /api/quiz/:id/results` - Get quiz results

### Chat
- `POST /api/chat/message` - Send a chat message
- `GET /api/chat/sessions` - Get user's chat sessions
- `POST /api/chat/session` - Create a new chat session
- `GET /api/chat/:sessionId` - Get a specific chat session
- `DELETE /api/chat/:sessionId` - Delete a chat session

## Setup Instructions

1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env` file based on the provided template
4. Start the development server:
   ```
   npm run dev
   ```

## Environment Variables

- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret for JWT tokens
- `JWT_EXPIRY` - JWT token expiry time
- `OPENAI_API_KEY` - OpenAI API key

## Development

To start the development server with hot reloading:

```
npm run dev
```

The server will run at `http://localhost:5000` by default.