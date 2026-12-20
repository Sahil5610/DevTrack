import mongoose from "mongoose";
import { getAuth } from "firebase-admin/auth";
import Issue from "../models/Issue.js";

// Fields users are allowed to modify directly
const editableFields = [
    "title",
    "description",
    "project",
    "category",
    "priority",
    "status",
    "dueDate"
];

// Custom error for invalid user assignment
class AssignmentError extends Error {
    constructor(message) {
        super(message);
        this.name = "AssignmentError";
    }
}

// Reusable error response
function sendError(res, status, message) {
    return res.status(status).json({
        success: false,
        message
    });
}

// Handle validation and server errors
function handleIssueError(res, error) {

    if (
        error.name === "ValidationError" ||
        error.name === "CastError" ||
        error.name === "AssignmentError"
    ) {
        return sendError(res, 400, error.message);
    }

    console.error(error);

    return sendError(res, 500, "Internal server error");
}

// Resolve a registered Firebase user
async function resolveAssignee(uid) {

    // Unassign issue
    if (uid === null || uid === "") {

        return {
            assignedToUid: null,
            assignedTo: "Unassigned"
        };

    }

    // Validate Firebase UID
    if (
        typeof uid !== "string" ||
        !uid.trim() ||
        uid.length > 128
    ) {
        throw new AssignmentError("Invalid developer UID");
    }

    try {

        const user = await getAuth().getUser(uid);

        if (user.disabled) {
            throw new AssignmentError(
                "Selected developer account is disabled"
            );
        }

        return {
            assignedToUid: user.uid,

            assignedTo: (
                user.displayName?.trim() ||
                `Developer (${user.uid.slice(-6)})`
            ).slice(0, 100)
        };

    } catch (error) {

        if (
            error.code === "auth/user-not-found" ||
            error.code === "auth/invalid-uid"
        ) {
            throw new AssignmentError(
                "Selected developer does not exist"
            );
        }

        throw error;
    }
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
            assignedToUid,
            dueDate
        } = req.body;

        // Verify developer and retrieve their name
        const assignment = await resolveAssignee(
            assignedToUid ?? null
        );

        const issue = await Issue.create({
            title,
            description,
            project,
            category,
            priority,
            status,
            ...assignment,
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

        const {
            search,
            status,
            priority,
            category,
            project
        } = req.query;

        const filter = {};

        const validStatuses = [
            "Open",
            "In Progress",
            "Resolved"
        ];

        const validPriorities = [
            "Low",
            "Medium",
            "High",
            "Critical"
        ];

        const validCategories = [
            "Bug",
            "Feature",
            "Improvement",
            "Task"
        ];

        // Filter by status
        if (status !== undefined) {

            if (!validStatuses.includes(status)) {
                return sendError(res, 400, "Invalid status");
            }

            filter.status = status;
        }

        // Filter by priority
        if (priority !== undefined) {

            if (!validPriorities.includes(priority)) {
                return sendError(res, 400, "Invalid priority");
            }

            filter.priority = priority;
        }

        // Filter by category
        if (category !== undefined) {

            if (!validCategories.includes(category)) {
                return sendError(res, 400, "Invalid category");
            }

            filter.category = category;
        }

        // Filter by project
        if (project !== undefined) {

            if (typeof project !== "string") {
                return sendError(res, 400, "Invalid project");
            }

            filter.project = project.trim();
        }

        // Search by title and description
        if (search !== undefined) {

            if (
                typeof search !== "string" ||
                search.length > 100
            ) {
                return sendError(res, 400, "Invalid search");
            }

            const keyword = search.trim();

            if (keyword) {

                const escapedKeyword = keyword.replace(
                    /[.*+?^${}()|[\]\\]/g,
                    "\\$&"
                );

                filter.$or = [
                    {
                        title: {
                            $regex: escapedKeyword,
                            $options: "i"
                        }
                    },
                    {
                        description: {
                            $regex: escapedKeyword,
                            $options: "i"
                        }
                    }
                ];
            }
        }

        const issues = await Issue.find(filter).sort({
            createdAt: -1
        });

        return res.status(200).json({
            success: true,
            count: issues.length,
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

    try {

        const updates = {};

        // Allow only editable fields
        for (const field of editableFields) {

            if (Object.hasOwn(body, field)) {
                updates[field] = body[field];
            }

        }

        // Update assignment only when UID is provided
        if (Object.hasOwn(body, "assignedToUid")) {

            const assignment = await resolveAssignee(
                body.assignedToUid
            );

            Object.assign(updates, assignment);
        }

        if (!Object.keys(updates).length) {

            return sendError(
                res,
                400,
                "No editable issue fields provided"
            );

        }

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