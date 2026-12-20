import express from "express";

import {
    createIssue,
    getIssues,
    getIssueById,
    updateIssue,
    deleteIssue
} from "../controllers/issueController.js";

import {
    getComments,
    addComment,
    deleteComment
} from "../controllers/commentController.js";

const router = express.Router();

// Issue routes
router.get("/", getIssues);
router.post("/", createIssue);

router.get("/:id", getIssueById);
router.put("/:id", updateIssue);
router.delete("/:id", deleteIssue);

// Comment routes
router.get("/:id/comments", getComments);
router.post("/:id/comments", addComment);
router.delete("/:id/comments/:commentId", deleteComment);

export default router;