const dotenv = require('dotenv');
dotenv.config();

module.exports = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoURI: process.env.MONGODB_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiry: process.env.JWT_EXPIRY || '7d',
  openaiApiKey: process.env.OPENAI_API_KEY,
  pdfCoApiKey: process.env.PDF_CO_API_KEY,
  
  // Cloudinary configuration
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET,
  },
  
  // Vector database configuration
  vectorDb: {
    pinecone: {
      apiKey: process.env.PINECONE_API_KEY,
      environment: process.env.PINECONE_ENVIRONMENT,
      index: process.env.PINECONE_INDEX,
    },
  },
  
  // Redis configuration
  redis: {
    // Use environment variable or default to localhost if not provided
    url: process.env.REDIS_URL || 'redis://localhost:6379',
    
    // Cache TTL (Time To Live): Default 24 hours (86400 seconds)
    ttl: parseInt(process.env.REDIS_TTL) || 86400,
    
    // Enable caching by default in production, can be disabled with REDIS_ENABLE_CACHING=false
    enableCaching: process.env.NODE_ENV === 'production' 
      ? process.env.REDIS_ENABLE_CACHING !== 'false'
      : process.env.REDIS_ENABLE_CACHING === 'true',
    
    // Connection options
    options: {
      // Maximum number of retry attempts
      maxRetries: parseInt(process.env.REDIS_MAX_RETRIES) || 5,
      
      // Connection timeout in milliseconds
      connectTimeout: parseInt(process.env.REDIS_CONNECT_TIMEOUT) || 5000,
    }
  },
  
  // Google OAuth configuration
  google: process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET ? {
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL || '/api/auth/google/callback',
    // The frontend URL where users will be redirected after successful authentication
    frontendCallbackURL: (process.env.FRONTEND_URL || 'http://localhost:3000') + '/auth/oauth-callback',
    enabled: true
  } : {
    enabled: false
  },
};