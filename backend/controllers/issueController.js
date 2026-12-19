import Issue from "../models/Issue.js";

export const createIssue = async (req, res) => {
    try {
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

        res.status(201).json({
            success: true,
            message: "Issue created successfully",
            data: issue
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};