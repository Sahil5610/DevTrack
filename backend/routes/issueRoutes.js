import express from "express";
import { createIssue } from "../controllers/issueController.js";

const router = express.Router();

router.post("/", createIssue);

export default router;