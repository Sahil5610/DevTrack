import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import issueRoutes from "./routes/issueRoutes.js";
// Load settings from .env before choosing the server port.
dotenv.config();
const port = process.env.PORT || 5000;
const app = express();

// Allow browser requests from any origin and parse incoming JSON bodies.
app.use(cors());
app.use(express.json());
app.use("/api/issues", issueRoutes);
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the DevTrack API!" });
});

// This checks that the server can respond without needing a database.
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

const startServer = async () => {
    await connectDB();

    app.listen(port, () => {
        console.log(`DevTrack API listening on port ${port}`);
    });
};

startServer();