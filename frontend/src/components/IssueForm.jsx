import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getUsers } from "../services/userService";

const initialForm = {
    title: "",
    description: "",
    project: "",
    category: "Bug",
    priority: "Medium",
    status: "Open",
    dueDate: ""
};

const LEGACY_ASSIGNEE = "__legacy_assignee__";

function IssueForm({
    onClose,
    onSubmit,
    initialData = null
}) {

    const dialogRef = useRef(null);
    useEffect(() => {
        const dialog = dialogRef.current;
        dialog.showModal();
        return () => dialog.close();
    }, []);

    const [formData, setFormData] = useState(() => ({
        ...initialForm,
        ...(initialData || {}),
        dueDate: initialData?.dueDate
            ? initialData.dueDate.slice(0, 10)
            : ""
    }));

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Registered users
    const [users, setUsers] = useState([]);
    const [usersLoading, setUsersLoading] = useState(true);
    const [usersError, setUsersError] = useState("");

    const isEditing = Boolean(initialData);

    const hasLegacyAssignee = Boolean(
        initialData?.assignedTo &&
        initialData.assignedTo !== "Unassigned" &&
        !initialData.assignedToUid
    );

    // Selected Firebase user
    const [assignedUid, setAssignedUid] = useState(
        initialData?.assignedToUid ||
        (hasLegacyAssignee ? LEGACY_ASSIGNEE : "")
    );

    const [assignmentChanged, setAssignmentChanged] =
        useState(false);

    const inputClass =
        "w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-blue-100";

    // Fetch registered users
    useEffect(() => {

        let active = true;

        const fetchUsers = async () => {

            try {

                const data = await getUsers();

                if (active) {
                    setUsers(data);
                }

            } catch (err) {

                if (active) {
                    setUsersError(
                        err.response?.data?.message ||
                        "Unable to load registered users"
                    );
                }

            } finally {

                if (active) {
                    setUsersLoading(false);
                }

            }
        };

        fetchUsers();

        return () => {
            active = false;
        };

    }, []);

    // Handle input changes
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    // Handle assignee selection
    const handleAssigneeChange = (e) => {

        const value = e.target.value;

        setAssignedUid(value);

        setAssignmentChanged(
            value !== LEGACY_ASSIGNEE
        );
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
            dueDate: formData.dueDate || null
        };

        // Only send assignment information when needed
        if (!isEditing || assignmentChanged) {

            if (assignedUid !== LEGACY_ASSIGNEE) {
                payload.assignedToUid = assignedUid || null;
            }

        }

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

        <dialog
            ref={dialogRef}
            aria-labelledby="issue-form-title"
            onCancel={(event) => {
                event.preventDefault();
                if (!loading) onClose();
            }}
            className="m-auto w-full max-w-[calc(36rem+2rem)] bg-transparent p-4 text-inherit backdrop:bg-slate-950/40"
        >

            <div
                className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-xl"
            >

                {/* Modal header */}
                <div className="flex items-center justify-between border-b border-line p-5">

                    <h2
                        id="issue-form-title"
                        className="text-xl font-semibold text-ink"
                    >
                        {isEditing
                            ? "Edit Issue"
                            : "Create New Issue"}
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

                    {/* Error message */}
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

                        {/* Registered user dropdown */}
                        <label className="block">

                            <span className="mb-1 block text-sm font-medium">
                                Assigned To
                            </span>

                            <select
                                name="assignedToUid"
                                value={assignedUid}
                                onChange={handleAssigneeChange}
                                disabled={
                                    usersLoading ||
                                    Boolean(usersError) ||
                                    loading
                                }
                                className={`${inputClass} disabled:opacity-50`}
                            >

                                <option value="">
                                    {usersLoading
                                        ? "Loading developers..."
                                        : "Unassigned"}
                                </option>

                                {/* Preserve previous manual assignment */}
                                {hasLegacyAssignee && (

                                    <option value={LEGACY_ASSIGNEE}>
                                        {initialData.assignedTo} (Previous)
                                    </option>

                                )}

                                {/* Preserve unavailable existing user */}
                                {assignedUid &&
                                    assignedUid !== LEGACY_ASSIGNEE &&
                                    !users.some(
                                        (user) =>
                                            user.uid === assignedUid
                                    ) && (

                                        <option value={assignedUid}>
                                            {initialData?.assignedTo ||
                                                "Existing assignee"}
                                        </option>

                                    )}

                                {/* Registered Firebase users */}
                                {users.map((user) => (

                                    <option
                                        key={user.uid}
                                        value={user.uid}
                                    >
                                        {user.name}
                                    </option>

                                ))}

                            </select>

                            {usersError && (

                                <p className="mt-1 text-xs text-red-600">
                                    {usersError}
                                </p>

                            )}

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

        </dialog>
    );
}

export default IssueForm;
