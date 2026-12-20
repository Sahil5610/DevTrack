import mongoose from "mongoose";
import Issue from "../models/Issue.js";

const MAX_COMMENTS = 100;

const sendError = (res, status, message) => {
    return res.status(status).json({
        success: false,
        message
    });
};

// GET all comments for an issue
export const getComments = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return sendError(res, 400, "Invalid issue ID");
        }

        const issue = await Issue.findById(id)
            .select("+comments");

        if (!issue) {
            return sendError(res, 404, "Issue not found");
        }

        return res.status(200).json({
            success: true,
            data: issue.comments || []
        });

    } catch (error) {
        console.error(error);
        return sendError(res, 500, "Unable to retrieve comments");
    }
};

// POST a new comment
export const addComment = async (req, res) => {
    try {
        const { id } = req.params;
        const message = req.body?.message;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return sendError(res, 400, "Invalid issue ID");
        }

        if (typeof message !== "string" || !message.trim()) {
            return sendError(res, 400, "Comment is required");
        }

        if (message.trim().length > 1000) {
            return sendError(
                res,
                400,
                "Comment cannot exceed 1000 characters"
            );
        }

        const comment = {
            _id: new mongoose.Types.ObjectId(),
            message: message.trim(),
            authorUid: req.user.uid,
            authorName: (req.user.name?.trim() || "Developer").slice(0, 100)
        };

        const issue = await Issue.findOneAndUpdate(
            {
                _id: id,
                [`comments.${MAX_COMMENTS - 1}`]: {
                    $exists: false
                }
            },
            {
                $push: { comments: comment }
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        ).select("+comments");

        if (!issue) {
            const exists = await Issue.exists({ _id: id });

            if (!exists) {
                return sendError(res, 404, "Issue not found");
            }

            return sendError(res, 409, "Comment limit reached");
        }

        return res.status(201).json({
            success: true,
            message: "Comment added successfully",
            data: issue.comments.id(comment._id)
        });

    } catch (error) {
        console.error(error);
        return sendError(res, 500, "Unable to add comment");
    }
};

// DELETE a comment
export const deleteComment = async (req, res) => {
    try {
        const { id, commentId } = req.params;

        if (
            !mongoose.isObjectIdOrHexString(id) ||
            !mongoose.isObjectIdOrHexString(commentId)
        ) {
            return sendError(res, 400, "Invalid ID");
        }

        const issue = await Issue.findById(id)
            .select("+comments");

        if (!issue) {
            return sendError(res, 404, "Issue not found");
        }

        const comment = issue.comments.id(commentId);

        if (!comment) {
            return sendError(res, 404, "Comment not found");
        }

        // Only the author can delete their comment
        if (comment.authorUid !== req.user.uid) {
            return sendError(
                res,
                403,
                "You can only delete your own comments"
            );
        }

        const result = await Issue.updateOne(
            { _id: id },
            {
                $pull: {
                    comments: {
                        _id: commentId,
                        authorUid: req.user.uid
                    }
                }
            }
        );

        if (!result.modifiedCount) {
            return sendError(res, 404, "Comment not found");
        }

        return res.status(200).json({
            success: true,
            message: "Comment deleted successfully"
        });

    } catch (error) {
        console.error(error);
        return sendError(res, 500, "Unable to delete comment");
    }
};