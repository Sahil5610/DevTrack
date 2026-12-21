import { MessageSquare, Trash2 } from "lucide-react";
import useAuth from "../hooks/useAuth";

function CommentList({
    comments,
    onDelete,
    deletingId,
    submitting
}) {

    const { user } = useAuth();

    if (!comments.length) {
        return (
            <div className="rounded-xl border border-dashed border-line p-8 text-center">

                <MessageSquare
                    size={30}
                    className="mx-auto mb-3 text-muted"
                />

                <p className="font-medium text-ink">
                    No comments yet
                </p>

                <p className="mt-1 text-sm text-muted">
                    Start the discussion by posting a comment.
                </p>

            </div>
        );
    }

    return (
        <div className="space-y-4">

            {comments.map((comment) => {

                const initials = (comment.authorName || "Developer")
                    .trim()
                    .split(/\s+/)
                    .slice(0, 2)
                    .map((word) => word[0])
                    .join("")
                    .toUpperCase();

                const isOwner =
                    user?.uid === comment.authorUid;

                return (
                    <div
                        key={comment._id}
                        className="flex items-start gap-3"
                    >

                        {/* User avatar */}
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-primary">
                            {initials}
                        </div>

                        {/* Comment content */}
                        <div className="min-w-0 flex-1 rounded-xl border border-line bg-slate-50 p-4">

                            <div className="flex items-center justify-between gap-2">

                                <div className="min-w-0 [overflow-wrap:anywhere]">

                                    <p className="text-sm font-semibold text-ink">
                                        {comment.authorName}

                                        {isOwner && (
                                            <span className="ml-2 text-xs font-normal text-muted">
                                                You
                                            </span>
                                        )}
                                    </p>

                                    <p className="mt-1 text-xs text-muted">
                                        {new Date(
                                            comment.createdAt
                                        ).toLocaleString()}
                                    </p>

                                </div>

                                {/* Owner-only delete button */}
                                {isOwner && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            onDelete(comment._id)
                                        }
                                        disabled={submitting || Boolean(deletingId)}
                                        aria-label="Delete comment"
                                        title="Delete comment"
                                        className="rounded-lg p-2 text-muted hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                )}

                            </div>

                            <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">
                                {comment.message}
                            </p>

                        </div>

                    </div>
                );
            })}

        </div>
    );
}

export default CommentList;
