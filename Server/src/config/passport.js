import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import User from "../models/users.model.js";
import { Strategy as FacebookStrategy } from "passport-facebook";

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },

    async (accessToken, refreshToken, profile, done) => {
      try {
        console.log(profile);

        const email = profile.emails[0].value;
        let user = await User.findOne({ email });

        if (!user) {
          user = await User.create({
            username: profile.displayName,
            email,
            avatar: profile.photos[0].value,
            googleId: profile.id,
            isVerified: true,
            termsAccepted: true,
            authProvider: "google",

            // password adding further
          });
        }
        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    },
  ),
);

passport.use(
  new FacebookStrategy(
    {
      clientID: process.env.FACEBOOK_APP_ID,
      clientSecret: process.env.FACEBOOK_APP_SECRET,
      callbackURL: process.env.FACEBOOK_CALLBACK_URL,
      profileFields: ["id", "displayName", "emails", "photos"],
    },

    async (accessToken, refreshToken, profile, done) => {
      try {
        // Email may not be returned if the user hides it or doesn't grant the email permission.
        const email = profile.emails?.[0]?.value;

        if (!email) {
          return done(
            new Error(
              "Facebook account does not have an accessible email address.",
            ),
            null,
          );
        }

        let user = await User.findOne({ email });

        if (!user) {
          user = await User.create({
            username: profile.displayName,
            email: email,
            avatar: profile.photos?.[0]?.value || "",
            facebookId: profile.id,

            // Match your existing schema
            passwordHash: "",
            isVerified: true,
            termsAccepted: true,
            authProvider: "facebook",
          });
        } else {
          // link facebook account if the user already exists
          if (!user.facebookId) {
            user.facebookId = profile.id;
            await user.save({ validateBeforeSave: false });
          }
        }

        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    },
  ),
);

passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((user, done) => {
  done(null, user);
});

export default passport;
