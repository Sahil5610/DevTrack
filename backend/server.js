import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import initializeFirebaseAdmin from "./config/firebaseAdmin.js";

import issueRoutes from "./routes/issueRoutes.js";
import statsRoutes from "./routes/statsRoutes.js";

import { authenticateUser } from "./middleware/authMiddleware.js";
import userRoutes from "./routes/userRoutes.js";
// Load environment variables
dotenv.config();

// Initialize Express
const app = express();
const port = process.env.PORT || 5000;

// Middleware
const origins = process.env.CORS_ORIGINS?.split(",").map(origin => origin.trim()).filter(Boolean);
app.use(cors({ origin: origins?.length ? origins : "*" }));
app.use(express.json());
app.use("/api/users", authenticateUser, userRoutes);
// Public root endpoint
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to the DevTrack API!"
    });
});

// Public health check
app.get("/api/health", (req, res) => {
    res.json({
        status: "ok"
    });
});

// Protected API routes
app.use("/api/issues", authenticateUser, issueRoutes);
app.use("/api/stats", authenticateUser, statsRoutes);

// Handle undefined routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    const status = Number.isInteger(error.status) && error.status >= 400 && error.status < 500
        ? error.status : 500;
    res.status(status).json({
        success: false,
        message: status === 500 ? "Internal server error" : "Invalid request"
    });
});

// Initialize services and start server
const startServer = async () => {
    try {
        initializeFirebaseAdmin();

        await connectDB();

        app.listen(port, () => {
            console.log(
                `DevTrack API listening on port ${port}`
            );
        });

    } catch (error) {
        console.error(
            "Server startup failed:",
            error.message
        );

        process.exit(1);
    }
};

startServer();
