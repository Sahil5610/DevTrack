import Issue from "../models/Issue.js";

export const getStats = async (req, res) => {
    try {
        const [
            totalIssues,
            openIssues,
            inProgressIssues,
            resolvedIssues,
            lowPriority,
            mediumPriority,
            highPriority,
            criticalPriority
        ] = await Promise.all([
            Issue.countDocuments(),
            Issue.countDocuments({ status: "Open" }),
            Issue.countDocuments({ status: "In Progress" }),
            Issue.countDocuments({ status: "Resolved" }),
            Issue.countDocuments({ priority: "Low" }),
            Issue.countDocuments({ priority: "Medium" }),
            Issue.countDocuments({ priority: "High" }),
            Issue.countDocuments({ priority: "Critical" })
        ]);

        const resolutionRate = totalIssues > 0
            ? Number(
                ((resolvedIssues / totalIssues) * 100)
                .toFixed(2)
              )
            : 0;

        return res.status(200).json({
            success: true,
            data: {
                totalIssues,
                openIssues,
                inProgressIssues,
                resolvedIssues,

                priorityDistribution: {
                    low: lowPriority,
                    medium: mediumPriority,
                    high: highPriority,
                    critical: criticalPriority
                },

                resolutionRate
            }
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve statistics"
        });
    }
};