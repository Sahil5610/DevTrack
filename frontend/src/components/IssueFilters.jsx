import { Search, X } from "lucide-react";

function IssueFilters({ filters, onChange, onClear }) {

    const inputClass =
        "w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-blue-100";

    return (
        <div className="rounded-xl border border-line bg-white p-4">

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-5">

                {/* Search input */}
                <div className="relative xl:col-span-2">

                    <Search
                        size={18}
                        className="absolute left-3 top-3 text-muted"
                    />

                    <input
                        type="text"
                        placeholder="Search issues..."
                        aria-label="Search issues"
                        value={filters.search}
                        onChange={(e) =>
                            onChange("search", e.target.value)
                        }
                        className={`${inputClass} pl-10`}
                    />

                </div>

                {/* Status filter */}
                <select
                    aria-label="Filter by status"
                    value={filters.status}
                    onChange={(e) =>
                        onChange("status", e.target.value)
                    }
                    className={inputClass}
                >
                    <option value="">All statuses</option>
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                </select>

                {/* Priority filter */}
                <select
                    aria-label="Filter by priority"
                    value={filters.priority}
                    onChange={(e) =>
                        onChange("priority", e.target.value)
                    }
                    className={inputClass}
                >
                    <option value="">All priorities</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                </select>

                {/* Category filter */}
                <select
                    aria-label="Filter by category"
                    value={filters.category}
                    onChange={(e) =>
                        onChange("category", e.target.value)
                    }
                    className={inputClass}
                >
                    <option value="">All categories</option>
                    <option value="Bug">Bug</option>
                    <option value="Feature">Feature</option>
                    <option value="Improvement">Improvement</option>
                    <option value="Task">Task</option>
                </select>

            </div>

            <button
                type="button"
                onClick={onClear}
                className="mt-3 flex items-center gap-1 text-sm text-muted hover:text-primary"
            >
                <X size={15} />
                Clear filters
            </button>

        </div>
    );
}

export default IssueFilters;