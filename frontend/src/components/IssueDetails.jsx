import { useEffect, useRef, useState } from "react";
import { X, MessageSquare, CalendarDays } from "lucide-react";

import StatusBadge from "./StatusBadge";
import PriorityBadge from "./PriorityBadge";
import CommentForm from "./CommentForm";
import CommentList from "./CommentList";

import {
    getComments,
    addComment,
    deleteComment
} from "../services/commentService";

function IssueDetails({ issue, onClose }) {

    const dialogRef = useRef(null);

    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [deletingId, setDeletingId] = useState(null);
    const [error, setError] = useState("");
    const [actionError, setActionError] = useState("");
    const [retryCount, setRetryCount] = useState(0);

    // Open the panel
    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog.open) {
            dialog.showModal();
        }

        return () => {
            if (dialog.open) {
                dialog.close();
            }
        };
    }, []);

    // Fetch comments
    useEffect(() => {
        let active = true;

        const fetchComments = async () => {
            try {
                const data = await getComments(issue._id);

                if (active) {
                    setComments(data);
                }

            } catch (err) {
                if (active) {
                    setError(
                        err.response?.data?.message ||
                        "Unable to retrieve comments"
                    );
                }

            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        fetchComments();

        return () => {
            active = false;
        };

    }, [issue._id, retryCount]);

    // Retry loading comments
    const retryComments = () => {
        setLoading(true);
        setError("");
        setRetryCount((previous) => previous + 1);
    };

    // Add comment
    const handleAddComment = async (message) => {
        if (submitting || deletingId) return false;

        try {
            setSubmitting(true);
            setActionError("");

            const newComment = await addComment(
                issue._id,
                message
            );

            setComments((previous) => [
                ...previous,
                newComment
            ]);

            return true;

        } catch (err) {
            setActionError(
                err.response?.data?.message ||
                "Unable to post comment"
            );

            return false;

        } finally {
            setSubmitting(false);
        }
    };

    // Delete comment
    const handleDeleteComment = async (commentId) => {
        if (deletingId || submitting) return;

        if (!window.confirm("Delete this comment?")) {
            return;
        }

        try {
            setDeletingId(commentId);
            setActionError("");

            await deleteComment(issue._id, commentId);

            setComments((previous) =>
                previous.filter(
                    (comment) => comment._id !== commentId
                )
            );

        } catch (err) {
            setActionError(
                err.response?.data?.message ||
                "Unable to delete comment"
            );

        } finally {
            setDeletingId(null);
        }
    };

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="issue-details-title"
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-xl border-0 bg-white p-0 text-ink shadow-2xl backdrop:bg-slate-950/40"
        >

            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-white px-6 py-4">

                <h2
                    id="issue-details-title"
                    className="text-lg font-semibold"
                >
                    Issue details
                </h2>

                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close issue details"
                    className="rounded-lg p-2 text-muted hover:bg-canvas"
                >
                    <X size={22} />
                </button>

            </div>

            <div className="space-y-6 p-6 [overflow-wrap:anywhere]">

                {/* Issue title and badges */}
                <div>

                    <h1 className="text-2xl font-bold text-ink">
                        {issue.title}
                    </h1>

                    <div className="mt-4 flex flex-wrap gap-2">

                        <StatusBadge status={issue.status} />

                        <PriorityBadge priority={issue.priority} />

                        <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                            {issue.category}
                        </span>

                    </div>

                </div>

                {/* Description */}
                <div>

                    <h3 className="mb-2 text-sm font-semibold">
                        Description
                    </h3>

                    <p className="whitespace-pre-wrap break-words text-sm leading-6 text-muted">
                        {issue.description}
                    </p>

                </div>

                {/* Issue metadata */}
                <div className="grid grid-cols-2 gap-4 rounded-xl border border-line p-4">

                    <div>
                        <p className="text-xs text-muted">
                            Project
                        </p>

                        <p className="mt-1 text-sm font-medium">
                            {issue.project}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-muted">
                            Assigned to
                        </p>

                        <p className="mt-1 text-sm font-medium">
                            {issue.assignedTo || "Unassigned"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-muted">
                            Created
                        </p>

                        <p className="mt-1 flex items-center gap-2 text-sm font-medium">
                            <CalendarDays size={15} />

                            {new Date(
                                issue.createdAt
                            ).toLocaleDateString()}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-muted">
                            Due date
                        </p>

                        <p className="mt-1 text-sm font-medium">
                            {issue.dueDate
                                ? new Date(issue.dueDate)
                                    .toLocaleDateString(undefined, { timeZone: "UTC" })
                                : "Not set"}
                        </p>
                    </div>

                </div>

                {/* Comments section */}
                <div className="space-y-5 border-t border-line pt-6">

                    <div className="flex items-center gap-2">

                        <MessageSquare size={20} />

                        <h3 className="text-lg font-semibold">
                            Discussion
                        </h3>

                        <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-medium text-primary">
                            {loading || error ? "—" : comments.length}
                        </span>

                    </div>

                    {loading ? (

                        <p className="py-6 text-center text-sm text-muted">
                            Loading comments...
                        </p>

                    ) : error ? (

                        <div className="rounded-xl bg-red-50 p-4">

                            <p className="text-sm text-red-600">
                                {error}
                            </p>

                            <button
                                onClick={retryComments}
                                className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white"
                            >
                                Retry
                            </button>

                        </div>

                    ) : (

                        <>

                            <CommentList
                                comments={comments}
                                onDelete={handleDeleteComment}
                                deletingId={deletingId}
                                submitting={submitting}
                            />

                            {actionError && (
                                <p
                                    role="alert"
                                    className="rounded-lg bg-red-50 p-3 text-sm text-red-600"
                                >
                                    {actionError}
                                </p>
                            )}

                            <CommentForm
                                onSubmit={handleAddComment}
                                submitting={submitting}
                                deleting={Boolean(deletingId)}
                            />

                        </>

                    )}

                </div>

            </div>

        </dialog>
    );
}

export default IssueDetails;
