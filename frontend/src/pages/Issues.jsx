import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

import {
    getIssues,
    createIssue,
    updateIssue,
    deleteIssue
} from "../services/issueService";

import IssueFilters from "../components/IssueFilters";
import IssueTable from "../components/IssueTable";
import IssueForm from "../components/IssueForm";
import ConfirmDialog from "../components/ConfirmDialog";
import IssueDetails from "../components/IssueDetails";

const initialFilters = {
    search: "",
    status: "",
    priority: "",
    category: ""
};

function Issues() {

    const [issues, setIssues] = useState([]);
    const [filters, setFilters] = useState(initialFilters);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [retryCount, setRetryCount] = useState(0);

    // Form states
    const [showForm, setShowForm] = useState(false);
    const [editingIssue, setEditingIssue] = useState(null);

    // Delete states
    const [deletingIssue, setDeletingIssue] = useState(null);
    const [deleteLoading, setDeleteLoading] = useState(false);
    const [deleteError, setDeleteError] = useState("");

    // Success notification
    const [message, setMessage] = useState("");

    // Issue details state
    const [selectedIssue, setSelectedIssue] = useState(null);

    // Refresh issues
    const refreshIssues = () => {
        setRetryCount((previous) => previous + 1);
    };

    // Update filters
    const handleFilterChange = (name, value) => {
        setFilters((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    // Clear filters
    const clearFilters = () => {
        setFilters(initialFilters);
    };

    // Open create form
    const openCreateForm = () => {
        setEditingIssue(null);
        setMessage("");
        setShowForm(true);
    };

    // Open edit form
    const handleEdit = (issue) => {
        setEditingIssue(issue);
        setMessage("");
        setShowForm(true);
    };

    // Close form
    const closeForm = () => {
        setShowForm(false);
        setEditingIssue(null);
    };

    // Open issue details
    const handleView = (issue) => {
        setSelectedIssue(issue);
    };

    // Close issue details
    const closeIssueDetails = () => {
        setSelectedIssue(null);
    };

    // Create or update issue
    const handleSaveIssue = async (issueData) => {

        if (editingIssue) {

            await updateIssue(
                editingIssue._id,
                issueData
            );

            setMessage("Issue updated successfully");

        } else {

            await createIssue(issueData);

            setMessage("Issue created successfully");

        }

        refreshIssues();
    };

    // Open delete confirmation
    const handleDelete = (issue) => {
        setDeletingIssue(issue);
        setDeleteError("");
        setMessage("");
    };

    // Confirm deletion
    const confirmDelete = async () => {

        if (!deletingIssue) return;

        try {

            setDeleteLoading(true);
            setDeleteError("");

            await deleteIssue(deletingIssue._id);

            setDeletingIssue(null);
            setMessage("Issue deleted successfully");

            refreshIssues();

        } catch (err) {

            setDeleteError(
                err.response?.data?.message ||
                "Unable to delete issue"
            );

        } finally {

            setDeleteLoading(false);

        }
    };

    // Fetch issues when filters or retryCount change
    useEffect(() => {

        let active = true;

        const timer = setTimeout(async () => {

            setLoading(true);
            setError("");

            try {

                const activeFilters = Object.fromEntries(
                    Object.entries(filters).filter(
                        ([, value]) => value !== ""
                    )
                );

                const data = await getIssues(activeFilters);

                if (active) {
                    setIssues(data);
                }

            } catch (err) {

                if (active) {
                    setError(
                        err.response?.data?.message ||
                        "Unable to retrieve issues"
                    );
                }

            } finally {

                if (active) {
                    setLoading(false);
                }

            }

        }, 300);

        return () => {
            active = false;
            clearTimeout(timer);
        };

    }, [filters, retryCount]);

    // Automatically dismiss success message
    useEffect(() => {

        if (!message) return;

        const timer = setTimeout(() => {
            setMessage("");
        }, 3000);

        return () => clearTimeout(timer);

    }, [message]);

    return (

        <div className="space-y-6">

            {/* Page heading */}
            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>

                    <h1 className="text-2xl font-bold text-ink">
                        Issues
                    </h1>

                    <p className="mt-1 text-sm text-muted">
                        Manage and track all development issues.
                    </p>

                </div>

                <button
                    type="button"
                    onClick={openCreateForm}
                    className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-hover"
                >

                    <Plus size={18} />

                    New Issue

                </button>

            </div>

            {/* Success notification */}
            {message && (

                <div
                    role="status"
                    className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700"
                >
                    {message}
                </div>

            )}

            {/* Search and filters */}
            <IssueFilters
                filters={filters}
                onChange={handleFilterChange}
                onClear={clearFilters}
            />

            {/* Issue list */}
            {loading ? (

                <div className="rounded-xl border border-line bg-white p-10 text-center text-muted">
                    Loading issues...
                </div>

            ) : error ? (

                <div className="rounded-xl border border-red-200 bg-red-50 p-5">

                    <p className="text-sm text-red-700">
                        {error}
                    </p>

                    <button
                        type="button"
                        onClick={refreshIssues}
                        className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white"
                    >
                        Retry
                    </button>

                </div>

            ) : (

                <IssueTable
                    issues={issues}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onView={handleView}
                />

            )}

            {/* Create or Edit form */}
            {showForm && (

                <IssueForm
                    key={editingIssue?._id || "new"}
                    initialData={editingIssue}
                    onSubmit={handleSaveIssue}
                    onClose={closeForm}
                />

            )}

            {/* Delete confirmation */}
            {deletingIssue && (

                <ConfirmDialog
                    issue={deletingIssue}
                    onConfirm={confirmDelete}
                    onCancel={() => setDeletingIssue(null)}
                    loading={deleteLoading}
                    error={deleteError}
                />

            )}

            {/* Issue details and comments panel */}
            {selectedIssue && (

                <IssueDetails
                    key={selectedIssue._id}
                    issue={selectedIssue}
                    onClose={closeIssueDetails}
                />

            )}

        </div>

    );
}

export default Issues;