// import passport from "passport";
// import { Strategy as FacebookStrategy } from "passport-facebook";
// import User from "../models/users.model.js";

// passport.use(
//   new FacebookStrategy(
//     {
//       clientId: process.env.FACEBOOK_APP_ID,
//       clientSecret: process.env.FACEBOOK_APP_SECRET,
//       callbackURL: process.env.FACEBOOK_CALLBACK_URL,
//       profileFields: ["id", "dislplayName", "emails", "photos"],
//     },

//     async (accessToken, refreshToken, profile, done) => {
//       try {
//         // Email may not be returned if the user hides it or doesn't grant the email permission.
//         const email = profile.emails?.[0]?.value;

//         if (!email) {
//           return done(
//             new Error(
//               "Facebook account does not have an accessible email address.",
//             ),
//             null,
//           );
//         }

//         let user = await User.findOne({ email });

//         if (!user) {
//           user = await User.create({
//             username: profile.displayName,
//             email: email,
//             avatar: profile.photos?.[0]?.value || "",
//             facebookId: profile.id,

//             // Match your existing schema
//             passwordHash: "",
//             isVerified: true,
//             termsAccepted: true,
//           });
//         } else {
//           // link facebook account if the user already exists
//           if (!user.facebookId) {
//             user.facebookId = profile.id;
//             await user.save({ validateBeforeSave: false });
//           }
//         }

//         return done(null, user);
//       } catch (error) {
//         return done(error, null);
//       }
//     },
//   ),
// );

// // Serialize user
// passport.serializeUser((user, done) => {
//   done(null, user.id);
// });

// // deserialize user
// passport.deserializeUser(async (id, done) => {
//   try {
//     const user = await User.findById(id);

//     if (!user) {
//       return done(null, false);
//     }
//     done(null, user);
//   } catch (error) {
//     done(error, null);
//   }
// });
