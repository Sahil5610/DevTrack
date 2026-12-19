import { useEffect, useState } from "react";

import {
    getIssues,
    updateIssue
} from "../services/issueService";

import KanbanColumn from "../components/KanbanColumn";

const columns = [
    {
        title: "Open",
        color: "bg-blue-500"
    },
    {
        title: "In Progress",
        color: "bg-amber-500"
    },
    {
        title: "Resolved",
        color: "bg-emerald-500"
    }
];

function KanbanBoard() {

    const [issues, setIssues] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [updatingIds, setUpdatingIds] = useState([]);
    const [retryCount, setRetryCount] = useState(0);

    // Fetch all issues
    useEffect(() => {

        let active = true;

        const loadIssues = async () => {

            try {
                setLoading(true);
                setError("");

                const data = await getIssues();

                if (active) {
                    setIssues(data);
                }

            } catch (err) {

                if (active) {
                    setError(
                        err.response?.data?.message ||
                        "Unable to load Kanban board"
                    );
                }

            } finally {

                if (active) {
                    setLoading(false);
                }
            }
        };

        loadIssues();

        return () => {
            active = false;
        };

    }, [retryCount]);

    // Change issue status
    const handleStatusChange = async (id, newStatus) => {

        setError("");
        setMessage("");

        setUpdatingIds((previous) => [...previous, id]);

        try {
            const updatedIssue = await updateIssue(id, {
                status: newStatus
            });

            setIssues((previous) =>
                previous.map((issue) =>
                    issue._id === id ? updatedIssue : issue
                )
            );

            setMessage("Issue status updated successfully");

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Unable to update issue status"
            );

        } finally {

            setUpdatingIds((previous) =>
                previous.filter((item) => item !== id)
            );
        }
    };

    // Clear success notification
    useEffect(() => {

        if (!message) return;

        const timer = setTimeout(() => {
            setMessage("");
        }, 3000);

        return () => clearTimeout(timer);

    }, [message]);

    return (

        <div className="space-y-6">

            {/* Heading */}
            <div>
                <h1 className="text-2xl font-bold text-ink">
                    Kanban Board
                </h1>

                <p className="mt-1 text-sm text-muted">
                    Track and manage the progress of development issues.
                </p>
            </div>

            {message && (
                <div
                    role="status"
                    className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700"
                >
                    {message}
                </div>
            )}

            {error && (
                <div
                    role="alert"
                    className="rounded-lg bg-red-50 p-4 text-sm text-red-700"
                >
                    {error}

                    <button
                        onClick={() =>
                            setRetryCount((previous) => previous + 1)
                        }
                        className="ml-3 font-semibold underline"
                    >
                        Retry
                    </button>

                </div>
            )}

            {loading ? (

                <div className="rounded-xl border border-line bg-white p-10 text-center text-muted">
                    Loading Kanban board...
                </div>

            ) : (

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">

                    {columns.map((column) => (

                        <KanbanColumn
                            key={column.title}
                            title={column.title}
                            color={column.color}

                            issues={issues.filter(
                                (issue) =>
                                    issue.status === column.title
                            )}

                            onStatusChange={handleStatusChange}
                            updatingIds={updatingIds}
                        />

                    ))}

                </div>

            )}

        </div>
    );
}

export default KanbanBoard;