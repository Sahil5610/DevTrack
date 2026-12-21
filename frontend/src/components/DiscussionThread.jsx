import { useEffect, useState } from "react";
import { RefreshCw, MessageSquare } from "lucide-react";

import StatusBadge from "./StatusBadge";
import PriorityBadge from "./PriorityBadge";
import CommentForm from "./CommentForm";
import CommentList from "./CommentList";

import {
    getComments,
    addComment,
    deleteComment
} from "../services/commentService";

function DiscussionThread({ issue }) {

    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [deletingId, setDeletingId] = useState(null);
    const [error, setError] = useState("");
    const [actionError, setActionError] = useState("");
    const [retryCount, setRetryCount] = useState(0);

    // Load comments for selected issue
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

    // Refresh comments
    const refreshComments = () => {

        setLoading(true);
        setError("");
        setActionError("");

        setRetryCount((previous) => previous + 1);
    };

    // Post a comment
    const handleAddComment = async (message) => {

        if (submitting || deletingId) return false;

        try {

            setSubmitting(true);
            setActionError("");

            const comment = await addComment(
                issue._id,
                message
            );

            setComments((previous) => [
                ...previous,
                comment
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

    // Delete a comment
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

        <div className="flex min-h-[600px] min-w-0 flex-col rounded-xl border border-line bg-white">

            {/* Discussion header */}
            <div className="border-b border-line p-5 [overflow-wrap:anywhere]">

                <div className="flex items-start justify-between gap-3">

                    <div className="min-w-0">

                        <h2 className="break-words text-lg font-bold text-ink">
                            {issue.title}
                        </h2>

                        <p className="mt-1 text-sm text-muted">
                            {issue.project}
                        </p>

                    </div>

                    <button
                        type="button"
                        onClick={refreshComments}
                        disabled={
                            loading ||
                            submitting ||
                            Boolean(deletingId)
                        }
                        title="Refresh discussion"
                        aria-label="Refresh discussion"
                        className="rounded-lg p-2 text-muted hover:bg-canvas disabled:opacity-50"
                    >
                        <RefreshCw size={18} />
                    </button>

                </div>

                <div className="mt-3 flex flex-wrap gap-2">

                    <StatusBadge status={issue.status} />

                    <PriorityBadge priority={issue.priority} />

                </div>

                <p className="mt-3 text-sm text-muted">
                    Assigned to: {issue.assignedTo || "Unassigned"}
                </p>

            </div>

            {/* Comments section */}
            <div className="flex-1 space-y-5 p-5">

                <div className="flex items-center gap-2">

                    <MessageSquare size={18} />

                    <h3 className="font-semibold text-ink">
                        Discussion
                    </h3>

                    <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs text-primary">
                        {loading || error ? "—" : comments.length}
                    </span>

                </div>

                {loading ? (

                    <p className="py-10 text-center text-sm text-muted">
                        Loading comments...
                    </p>

                ) : error ? (

                    <div className="rounded-lg bg-red-50 p-4">

                        <p className="text-sm text-red-600">
                            {error}
                        </p>

                        <button
                            onClick={refreshComments}
                            className="mt-3 text-sm font-semibold text-red-600 underline"
                        >
                            Retry
                        </button>

                    </div>

                ) : (

                    <CommentList
                        comments={comments}
                        onDelete={handleDeleteComment}
                        deletingId={deletingId}
                        submitting={submitting}
                    />

                )}

            </div>

            {/* Comment composer */}
            {!loading && !error && (

                <div className="space-y-3 border-t border-line p-5">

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

                </div>

            )}

        </div>
    );
}

export default DiscussionThread;
