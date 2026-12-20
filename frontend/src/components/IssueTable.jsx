import { Eye, Pencil, Trash2 } from "lucide-react";

import StatusBadge from "./StatusBadge";
import PriorityBadge from "./PriorityBadge";

function IssueTable({ issues, onEdit, onDelete, onView }) {

    if (issues.length === 0) {
        return (
            <div className="rounded-xl border border-line bg-white p-10 text-center">

                <h3 className="font-semibold text-ink">
                    No issues found
                </h3>

                <p className="mt-2 text-sm text-muted">
                    Try changing the search or filters.
                </p>

            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-xl border border-line bg-white">

            <div className="overflow-x-auto">

                <table className="w-full text-left text-sm">

                    <thead className="border-b border-line bg-slate-50">
                        <tr>
                            <th className="px-5 py-4 font-medium text-muted">Issue</th>
                            <th className="px-5 py-4 font-medium text-muted">Project</th>
                            <th className="px-5 py-4 font-medium text-muted">Status</th>
                            <th className="px-5 py-4 font-medium text-muted">Priority</th>
                            <th className="px-5 py-4 font-medium text-muted">Assigned To</th>
                            <th className="px-5 py-4 font-medium text-muted">Category</th>
                            <th className="px-5 py-4 font-medium text-muted">Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {issues.map((issue) => (

                            <tr
                                key={issue._id}
                                className="border-b border-line last:border-0 hover:bg-slate-50"
                            >

                                <td className="px-5 py-4">

                                    <button
                                        type="button"
                                        onClick={() => onView(issue)}
                                        className="text-left font-medium text-ink hover:text-primary hover:underline"
                                    >
                                        {issue.title}
                                    </button>

                                    <p className="mt-1 max-w-xs truncate text-xs text-muted">
                                        {issue.description}
                                    </p>

                                </td>

                                <td className="px-5 py-4">
                                    {issue.project}
                                </td>

                                <td className="px-5 py-4">
                                    <StatusBadge status={issue.status} />
                                </td>

                                <td className="px-5 py-4">
                                    <PriorityBadge priority={issue.priority} />
                                </td>

                                <td className="px-5 py-4">
                                    {issue.assignedTo || "Unassigned"}
                                </td>

                                <td className="px-5 py-4">
                                    {issue.category}
                                </td>

                                <td className="px-5 py-4">

                                    <div className="flex items-center gap-2">

                                        {/* View details button */}
                                        <button
                                            type="button"
                                            onClick={() => onView(issue)}
                                            title="View issue details"
                                            aria-label={`View ${issue.title}`}
                                            className="rounded-lg bg-slate-100 p-2 text-slate-600 transition-colors hover:bg-slate-200"
                                        >
                                            <Eye size={16} />
                                        </button>

                                        {/* Edit button */}
                                        <button
                                            type="button"
                                            onClick={() => onEdit(issue)}
                                            title="Edit issue"
                                            aria-label={`Edit ${issue.title}`}
                                            className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                                        >
                                            <Pencil size={16} />
                                        </button>

                                        {/* Delete button */}
                                        <button
                                            type="button"
                                            onClick={() => onDelete(issue)}
                                            title="Delete issue"
                                            aria-label={`Delete ${issue.title}`}
                                            className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                                        >
                                            <Trash2 size={16} />
                                        </button>

                                    </div>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

            <div className="border-t border-line px-5 py-4 text-sm text-muted">
                Showing {issues.length} issues
            </div>

        </div>
    );
}

export default IssueTable;