# Google OAuth Integration Guide

## Setup Instructions

### 1. Create a Google Cloud Project

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to "APIs & Services" > "Credentials"

### 2. Configure OAuth Consent Screen

1. Go to "OAuth consent screen" tab
2. Select "External" user type
3. Fill out the required information:
   - App name: Pulse
   - User support email
   - Developer contact information
4. Add scopes: `./auth/userinfo.email` and `./auth/userinfo.profile`
5. Add your domain to the authorized domains
6. Save and continue

### 3. Create OAuth Credentials

1. Go to "Credentials" tab
2. Click "Create Credentials" > "OAuth client ID"
3. Select "Web application"
4. Add a name for your client
5. Add authorized JavaScript origins:
   - `http://localhost:3000` (for development)
   - Your production domain (if applicable)
6. Add authorized redirect URIs:
   - `http://localhost:5000/api/auth/google/callback` (for development)
   - Your production callback URL (if applicable)
7. Click "Create"

### 4. Update Environment Variables

Add the following to your `.env` file:

```
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret
GOOGLE_CALLBACK_URL=/api/auth/google/callback
FRONTEND_URL=http://localhost:3000
```

### 5. Testing OAuth Flow

1. Start both your frontend and backend servers
2. Click on the "Continue with Google" button on the login/signup page
3. You should be redirected to Google's authentication page
4. After successful authentication, you'll be redirected back to your application