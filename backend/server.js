import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import issueRoutes from "./routes/issueRoutes.js";
import statsRoutes from "./routes/statsRoutes.js";

// Load environment variables
dotenv.config();

// Initialize Express
const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Root endpoint
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to the DevTrack API!"
    });
});

// Health check endpoint
app.get("/api/health", (req, res) => {
    res.json({
        status: "ok"
    });
});

// Issue routes
app.use("/api/issues", issueRoutes);
app.use("/api/stats", statsRoutes);

// Handle undefined routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Connect database and start server
const startServer = async () => {
    await connectDB();

    app.listen(port, () => {
        console.log(
            `DevTrack API listening on port ${port}`
        );
    });
};

startServer();