import mongoose from "mongoose";
import Issue from "../models/Issue.js";

// Fields that users are allowed to modify
const editableFields = [
    "title",
    "description",
    "project",
    "category",
    "priority",
    "status",
    "assignedTo",
    "dueDate"
];

// Reusable error response
function sendError(res, status, message) {
    return res.status(status).json({
        success: false,
        message
    });
}

// Handle Mongoose and server errors
function handleIssueError(res, error) {
    if (
        error.name === "ValidationError" ||
        error.name === "CastError"
    ) {
        return sendError(res, 400, error.message);
    }

    console.error(error);

    return sendError(res, 500, "Internal server error");
}

// POST /api/issues
// Create a new issue
export const createIssue = async (req, res) => {
    try {
        if (
            !req.body ||
            typeof req.body !== "object" ||
            Array.isArray(req.body) ||
            Object.keys(req.body).length === 0
        ) {
            return sendError(
                res,
                400,
                "A valid JSON request body is required"
            );
        }

        const {
            title,
            description,
            project,
            category,
            priority,
            status,
            assignedTo,
            dueDate
        } = req.body;

        const issue = await Issue.create({
            title,
            description,
            project,
            category,
            priority,
            status,
            assignedTo,
            dueDate
        });

        return res.status(201).json({
            success: true,
            message: "Issue created successfully",
            data: issue
        });

    } catch (error) {
        return handleIssueError(res, error);
    }
};

// GET /api/issues
// Retrieve all issues
export const getIssues = async (req, res) => {
    try {
        const issues = await Issue.find().sort({
            createdAt: -1
        });

        return res.status(200).json({
            success: true,
            data: issues
        });

    } catch (error) {
        return handleIssueError(res, error);
    }
};

// GET /api/issues/:id
// Retrieve a single issue
export const getIssueById = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.isObjectIdOrHexString(id)) {
        return sendError(res, 400, "Invalid issue ID");
    }

    try {
        const issue = await Issue.findById(id);

        if (!issue) {
            return sendError(res, 404, "Issue not found");
        }

        return res.status(200).json({
            success: true,
            data: issue
        });

    } catch (error) {
        return handleIssueError(res, error);
    }
};

// PUT /api/issues/:id
// Update an existing issue
export const updateIssue = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.isObjectIdOrHexString(id)) {
        return sendError(res, 400, "Invalid issue ID");
    }

    const { body } = req;

    if (
        !body ||
        typeof body !== "object" ||
        Array.isArray(body)
    ) {
        return sendError(res, 400, "Expected an issue object");
    }

    const updates = {};

    // Allow only editable fields
    for (const field of editableFields) {
        if (Object.hasOwn(body, field)) {
            updates[field] = body[field];
        }
    }

    if (!Object.keys(updates).length) {
        return sendError(
            res,
            400,
            "No editable issue fields provided"
        );
    }

    try {
        const issue = await Issue.findByIdAndUpdate(
            id,
            { $set: updates },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!issue) {
            return sendError(res, 404, "Issue not found");
        }

        return res.status(200).json({
            success: true,
            message: "Issue updated successfully",
            data: issue
        });

    } catch (error) {
        return handleIssueError(res, error);
    }
};

// DELETE /api/issues/:id
// Delete an existing issue
export const deleteIssue = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.isObjectIdOrHexString(id)) {
        return sendError(res, 400, "Invalid issue ID");
    }

    try {
        const issue = await Issue.findByIdAndDelete(id);

        if (!issue) {
            return sendError(res, 404, "Issue not found");
        }

        return res.status(200).json({
            success: true,
            message: "Issue deleted successfully",
            data: issue
        });

    } catch (error) {
        return handleIssueError(res, error);
    }
};