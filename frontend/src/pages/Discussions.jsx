import { useEffect, useState } from "react";
import { Search, MessagesSquare } from "lucide-react";

import { getIssues } from "../services/issueService";

import DiscussionThread from "../components/DiscussionThread";
import StatusBadge from "../components/StatusBadge";

function Discussions() {

    const [issues, setIssues] = useState([]);
    const [selectedId, setSelectedId] = useState(null);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [retryCount, setRetryCount] = useState(0);

    // Fetch all issues
    useEffect(() => {

        let active = true;

        const fetchIssues = async () => {

            try {

                const data = await getIssues();

                if (active) {
                    setIssues(data);
                }

            } catch (err) {

                if (active) {
                    setError(
                        err.response?.data?.message ||
                        "Unable to retrieve discussions"
                    );
                }

            } finally {

                if (active) {
                    setLoading(false);
                }

            }
        };

        fetchIssues();

        return () => {
            active = false;
        };

    }, [retryCount]);

    // Retry fetching issues
    const retry = () => {

        setLoading(true);
        setError("");

        setRetryCount((previous) => previous + 1);
    };

    // Search issues locally
    const keyword = search.trim().toLowerCase();

    const filteredIssues = issues.filter((issue) =>

        [issue.title, issue.project].some((value) =>
            String(value || "")
                .toLowerCase()
                .includes(keyword)
        )

    );

    // Select requested issue or first issue
    const selectedIssue =
        filteredIssues.find((issue) => issue._id === selectedId) ||
        filteredIssues[0] ||
        null;

    const activeIssueId = selectedIssue?._id;

    if (loading) {

        return (
            <div className="rounded-xl border border-line bg-white p-10 text-center text-muted">
                Loading discussions...
            </div>
        );

    }

    if (error) {

        return (
            <div className="rounded-xl bg-red-50 p-5">

                <p className="text-sm text-red-600">
                    {error}
                </p>

                <button
                    onClick={retry}
                    className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white"
                >
                    Retry
                </button>

            </div>
        );

    }

    return (

        <div className="space-y-6">

            {/* Page heading */}
            <div>

                <h1 className="text-2xl font-bold text-ink">
                    Discussions
                </h1>

                <p className="mt-1 text-sm text-muted">
                    Collaborate with developers and discuss development issues.
                </p>

            </div>

            {/* Discussions layout */}
            <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[320px_minmax(0,1fr)]">

                {/* Issue list */}
                <div className="overflow-hidden rounded-xl border border-line bg-white">

                    <div className="border-b border-line p-4">

                        <h2 className="font-semibold text-ink">
                            Issue discussions
                        </h2>

                        <div className="relative mt-3">

                            <Search
                                size={17}
                                className="absolute left-3 top-3 text-muted"
                            />

                            <input
                                type="search"
                                aria-label="Search issue discussions"
                                placeholder="Search issues..."
                                value={search}
                                onChange={(e) =>
                                    setSearch(e.target.value)
                                }
                                className="w-full rounded-lg border border-line py-2.5 pl-9 pr-3 text-sm outline-none focus:border-primary"
                            />

                        </div>

                    </div>

                    <div className="max-h-[550px] overflow-y-auto p-2">

                        {filteredIssues.length === 0 ? (

                            <p className="p-5 text-center text-sm text-muted">
                                No issues found
                            </p>

                        ) : (

                            filteredIssues.map((issue) => (

                                <button
                                    type="button"
                                    key={issue._id}
                                    onClick={() =>
                                        setSelectedId(issue._id)
                                    }
                                    aria-pressed={
                                        activeIssueId === issue._id
                                    }
                                    className={`mb-1 w-full rounded-lg p-3 text-left transition-colors ${
                                        activeIssueId === issue._id
                                            ? "bg-blue-50 ring-1 ring-blue-200"
                                            : "hover:bg-slate-50"
                                    }`}
                                >

                                    <p className="truncate text-sm font-semibold text-ink">
                                        {issue.title}
                                    </p>

                                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2">

                                        <p className="min-w-0 [overflow-wrap:anywhere] text-xs text-muted">
                                            {issue.project}
                                        </p>

                                        <StatusBadge
                                            status={issue.status}
                                        />

                                    </div>

                                </button>

                            ))

                        )}

                    </div>

                </div>

                {/* Selected issue discussion */}
                {selectedIssue ? (

                    <DiscussionThread
                        key={selectedIssue._id}
                        issue={selectedIssue}
                    />

                ) : (

                    <div className="flex min-h-[500px] flex-col items-center justify-center rounded-xl border border-line bg-white p-6 text-center">

                        <MessagesSquare
                            size={45}
                            className="mb-4 text-muted"
                        />

                        <h3 className="font-semibold text-ink">
                            No discussion selected
                        </h3>

                        <p className="mt-2 text-sm text-muted">
                            Create an issue or select one to start discussing.
                        </p>

                    </div>

                )}

            </div>

        </div>
    );
}

export default Discussions;
