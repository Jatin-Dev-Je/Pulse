const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../models/User');
const { google } = require('./env');

// Serialize user ID for the session
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Deserialize user from the session
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    done(error);
  }
});

// Configure Google strategy if credentials are available
if (google && google.clientID && google.clientSecret) {
  console.log('Google OAuth credentials found, configuring strategy...');
  passport.use(
    new GoogleStrategy(
      {
        clientID: google.clientID,
        clientSecret: google.clientSecret,
        callbackURL: google.callbackURL,
        proxy: true,
        passReqToCallback: true,
      },
    async (req, accessToken, refreshToken, profile, done) => {
      try {
        // Check if user exists in database by Google ID
        let user = await User.findOne({ googleId: profile.id });

        if (user) {
          // User found, update last login
          user.lastLogin = new Date();
          await user.save({ validateBeforeSave: false });
          return done(null, user);
        }

        // Check if user exists with same email
        user = await User.findOne({ email: profile.emails[0].value });
        
        if (user) {
          // Link Google ID to existing account
          user.googleId = profile.id;
          if (!user.avatarUrl && profile.photos && profile.photos.length > 0) {
            user.avatarUrl = profile.photos[0].value;
          }
          user.lastLogin = new Date();
          await user.save({ validateBeforeSave: false });
          return done(null, user);
        }

        // Create a new user if none exists
        const newUser = await User.create({
          name: profile.displayName,
          email: profile.emails[0].value,
          googleId: profile.id,
          avatarUrl: profile.photos && profile.photos.length > 0 ? profile.photos[0].value : null,
          lastLogin: new Date(),
        });

        return done(null, newUser);
      } catch (error) {
        return done(error);
      }
    }
  )
  );
} else {
  console.log('Google OAuth credentials not found or incomplete. Google authentication will not be available.');
}

module.exports = passport;