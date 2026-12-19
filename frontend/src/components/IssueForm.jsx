import { useState } from "react";
import { X } from "lucide-react";

const initialForm = {
    title: "",
    description: "",
    project: "",
    category: "Bug",
    priority: "Medium",
    status: "Open",
    assignedTo: "",
    dueDate: ""
};

function IssueForm({
    onClose,
    onSubmit,
    initialData = null
}) {

    const [formData, setFormData] = useState(() => ({
        ...initialForm,
        ...(initialData || {}),
        dueDate: initialData?.dueDate
            ? initialData.dueDate.slice(0, 10)
            : ""
    }));

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const isEditing = Boolean(initialData);

    const inputClass =
        "w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-blue-100";

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        if (
            !formData.title.trim() ||
            !formData.description.trim() ||
            !formData.project.trim()
        ) {
            setError(
                "Title, description and project are required."
            );
            return;
        }

        const payload = {
            title: formData.title.trim(),
            description: formData.description.trim(),
            project: formData.project.trim(),
            category: formData.category,
            priority: formData.priority,
            status: formData.status,
            assignedTo:
                formData.assignedTo?.trim() || "Unassigned",
            dueDate: formData.dueDate || null
        };

        try {
            setLoading(true);

            await onSubmit(payload);

            onClose();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to save issue"
            );

        } finally {
            setLoading(false);
        }
    };

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">

            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="issue-form-title"
                className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-xl"
            >

                {/* Modal header */}
                <div className="flex items-center justify-between border-b border-line p-5">

                    <h2
                        id="issue-form-title"
                        className="text-xl font-semibold text-ink"
                    >
                        {isEditing ? "Edit Issue" : "Create New Issue"}
                    </h2>

                    <button
                        type="button"
                        aria-label="Close form"
                        disabled={loading}
                        onClick={onClose}
                        className="text-muted hover:text-ink"
                    >
                        <X size={22} />
                    </button>

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4 p-5"
                >

                    {error && (
                        <div
                            role="alert"
                            className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
                        >
                            {error}
                        </div>
                    )}

                    {/* Title */}
                    <label className="block">
                        <span className="mb-1 block text-sm font-medium">
                            Title *
                        </span>

                        <input
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            maxLength={100}
                            placeholder="Enter issue title"
                            className={inputClass}
                        />
                    </label>

                    {/* Description */}
                    <label className="block">
                        <span className="mb-1 block text-sm font-medium">
                            Description *
                        </span>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            maxLength={2000}
                            rows={4}
                            placeholder="Describe the issue"
                            className={inputClass}
                        />
                    </label>

                    {/* Project */}
                    <label className="block">
                        <span className="mb-1 block text-sm font-medium">
                            Project *
                        </span>

                        <input
                            name="project"
                            value={formData.project}
                            onChange={handleChange}
                            required
                            placeholder="Project name"
                            className={inputClass}
                        />
                    </label>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                        {/* Category */}
                        <label className="block">
                            <span className="mb-1 block text-sm font-medium">
                                Category
                            </span>

                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option>Bug</option>
                                <option>Feature</option>
                                <option>Improvement</option>
                                <option>Task</option>
                            </select>
                        </label>

                        {/* Priority */}
                        <label className="block">
                            <span className="mb-1 block text-sm font-medium">
                                Priority
                            </span>

                            <select
                                name="priority"
                                value={formData.priority}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option>Low</option>
                                <option>Medium</option>
                                <option>High</option>
                                <option>Critical</option>
                            </select>
                        </label>

                        {/* Status */}
                        <label className="block">
                            <span className="mb-1 block text-sm font-medium">
                                Status
                            </span>

                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option>Open</option>
                                <option>In Progress</option>
                                <option>Resolved</option>
                            </select>
                        </label>

                        {/* Assigned to */}
                        <label className="block">
                            <span className="mb-1 block text-sm font-medium">
                                Assigned To
                            </span>

                            <input
                                name="assignedTo"
                                value={formData.assignedTo}
                                onChange={handleChange}
                                placeholder="Developer name"
                                className={inputClass}
                            />
                        </label>

                    </div>

                    {/* Due date */}
                    <label className="block">
                        <span className="mb-1 block text-sm font-medium">
                            Due Date
                        </span>

                        <input
                            type="date"
                            name="dueDate"
                            value={formData.dueDate}
                            onChange={handleChange}
                            className={inputClass}
                        />
                    </label>

                    {/* Actions */}
                    <div className="flex justify-end gap-3 border-t border-line pt-4">

                        <button
                            type="button"
                            disabled={loading}
                            onClick={onClose}
                            className="rounded-lg border border-line px-4 py-2 text-sm"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-50"
                        >
                            {loading
                                ? "Saving..."
                                : isEditing
                                    ? "Save Changes"
                                    : "Create Issue"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default IssueForm;