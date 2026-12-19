import { AlertTriangle } from "lucide-react";

function ConfirmDialog({
    issue,
    onConfirm,
    onCancel,
    loading,
    error
}) {

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">

            <div
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="delete-dialog-title"
                className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            >

                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
                    <AlertTriangle size={24} />
                </div>

                <h2
                    id="delete-dialog-title"
                    className="text-xl font-semibold text-ink"
                >
                    Delete Issue?
                </h2>

                <p className="mt-2 text-sm text-muted">
                    Are you sure you want to delete
                    {" "}
                    <span className="font-semibold text-ink">
                        {issue.title}
                    </span>
                    ? This action cannot be undone.
                </p>

                {error && (
                    <p
                        role="alert"
                        className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
                    >
                        {error}
                    </p>
                )}

                <div className="mt-6 flex justify-end gap-3">

                    <button
                        type="button"
                        disabled={loading}
                        onClick={onCancel}
                        className="rounded-lg border border-line px-4 py-2 text-sm"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        disabled={loading}
                        onClick={onConfirm}
                        className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700 disabled:opacity-50"
                    >
                        {loading ? "Deleting..." : "Delete Issue"}
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ConfirmDialog;