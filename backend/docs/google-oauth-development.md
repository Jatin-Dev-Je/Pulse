# Setting up Google OAuth for Development

To properly test Google OAuth in your development environment, follow these steps:

## 1. Create OAuth Credentials

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to "APIs & Services" > "Credentials"
4. Configure the OAuth consent screen (External)
5. Create OAuth client ID credentials for a Web application
6. Add authorized JavaScript origins:
   - `http://localhost:3000`
7. Add authorized redirect URIs:
   - `http://localhost:5000/api/auth/google/callback`

## 2. Update Environment Variables

Create a `.env` file in the backend directory with:

```
GOOGLE_CLIENT_ID=your_client_id_here
GOOGLE_CLIENT_SECRET=your_client_secret_here
FRONTEND_URL=http://localhost:3000
```

## 3. Temporary Solution

If you don't want to set up Google OAuth yet but want the app to run without errors, create the `.env` file but leave the Google credentials blank. The app will automatically disable Google OAuth functionality when credentials are missing.

## Important Notes

- The application includes a status check mechanism that will only show the Google login buttons if valid credentials are configured.
- The Google Auth route will return proper error messages if credentials are not configured.
- For production, set these environment variables in your hosting provider.