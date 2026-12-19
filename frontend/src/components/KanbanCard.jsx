import { UserRound } from "lucide-react";
import PriorityBadge from "./PriorityBadge";

function KanbanCard({
    issue,
    onStatusChange,
    updating
}) {
    return (
        <div className="space-y-3 rounded-xl border border-line bg-white p-4 shadow-sm">

            <div className="flex items-center justify-between">
                <PriorityBadge priority={issue.priority} />

                <span className="text-xs text-muted">
                    {issue.category}
                </span>
            </div>

            <h3 className="font-semibold text-ink">
                {issue.title}
            </h3>

            <p className="line-clamp-2 text-sm text-muted">
                {issue.description}
            </p>

            <p className="text-xs font-medium text-muted">
                {issue.project}
            </p>

            <div className="flex items-center gap-2 border-t border-line pt-3 text-sm text-muted">

                <UserRound size={16} />

                {issue.assignedTo || "Unassigned"}

            </div>

            <select
                aria-label={`Change status of ${issue.title}`}
                value={issue.status}
                disabled={updating}
                onChange={(e) =>
                    onStatusChange(issue._id, e.target.value)
                }
                className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm outline-none focus:border-primary disabled:opacity-50"
            >
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
            </select>

            {updating && (
                <p className="text-xs text-muted">
                    Updating status...
                </p>
            )}

        </div>
    );
}

export default KanbanCard;