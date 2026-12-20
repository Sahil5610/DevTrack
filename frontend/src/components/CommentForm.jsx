import { useState } from "react";
import { Send } from "lucide-react";

function CommentForm({ onSubmit, submitting }) {

    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!message.trim() || submitting) return;

        const success = await onSubmit(message.trim());

        if (success) {
            setMessage("");
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-3"
        >

            <label
                htmlFor="comment-message"
                className="block text-sm font-medium text-ink"
            >
                Add a comment
            </label>

            <textarea
                id="comment-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share an update or discuss this issue..."
                maxLength={1000}
                disabled={submitting}
                className="w-full resize-none rounded-xl border border-line bg-white p-3 text-sm text-ink outline-none placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-blue-100"
            />

            <div className="flex items-center justify-between">

                <span className="text-xs text-muted">
                    {message.length}/1000 characters
                </span>

                <button
                    type="submit"
                    disabled={!message.trim() || submitting}
                    className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-50"
                >
                    <Send size={16} />

                    {submitting ? "Posting..." : "Post comment"}

                </button>

            </div>

        </form>
    );
}

export default CommentForm;