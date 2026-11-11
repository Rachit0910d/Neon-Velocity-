import dotenv from "dotenv";
dotenv.config();

import connectDB from "./db/config.js";
connectDB();

import session from "express-session";
import passport from "./config/passport.js";

import userRoutes from "./routes/user.routes.js";
import organizerRoutes from "./routes/organizer.routes.js";
import tournamentRoutes from "./routes/tournament.route.js";
import gameRoutes from "./routes/game.routes.js";

import express from "express";
const app = express();

import cors from "cors";
app.use(
    cors({
        origin: (origin, callback) => {
            if (!origin || /^https?:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)) {
                callback(null, true);
                return;
            }

            callback(new Error("Origin is not allowed by CORS"));
        },
        credentials: true
    })
);

import cookieParser from "cookie-parser";
app.use(cookieParser());

app.use(session({
    secret: process.env.SESSION_SECRET || "temporary-secret",
    resave: false,
    saveUninitialized: false
}));

// parse JSON and urlencoded request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(passport.initialize());
app.use(passport.session());

app.use('/users', userRoutes);
app.use("/organizers", organizerRoutes);
app.use("/tournaments", tournamentRoutes);
app.use("/games", gameRoutes);

// Global error handling middleware
app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        success: err.success !== undefined ? err.success : false,
        message: err.message || "Internal Server Error",
        errors: err.errors || [],
        // Only include stack trace in development
        stack: process.env.NODE_ENV === "development" ? err.stack : {}
    });
});

export default app;