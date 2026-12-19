import KanbanCard from "./KanbanCard";

function KanbanColumn({
    title,
    color,
    issues,
    onStatusChange,
    updatingIds
}) {
    return (
        <section className="min-h-[400px] space-y-4 rounded-xl border border-line bg-slate-100 p-4">

            {/* Column heading */}
            <div className="flex items-center gap-2">

                <span
                    className={`h-3 w-3 rounded-full ${color}`}
                />

                <h2 className="font-semibold text-ink">
                    {title}
                </h2>

                <span className="ml-auto rounded-full bg-white px-2 py-1 text-xs font-medium text-muted">
                    {issues.length}
                </span>

            </div>

            {/* Issue cards */}
            {issues.length === 0 ? (

                <div className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-muted">
                    No issues
                </div>

            ) : (

                issues.map((issue) => (

                    <KanbanCard
                        key={issue._id}
                        issue={issue}
                        onStatusChange={onStatusChange}
                        updating={updatingIds.includes(issue._id)}
                    />

                ))

            )}

        </section>
    );
}

export default KanbanColumn;