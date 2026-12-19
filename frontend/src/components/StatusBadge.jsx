const statusStyles = {
    "Open": "bg-blue-50 text-blue-700",

    "In Progress": "bg-amber-50 text-amber-700",

    "Resolved": "bg-emerald-50 text-emerald-700"
};

function StatusBadge({ status }) {
    return (
        <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                statusStyles[status] || "bg-gray-100 text-gray-600"
            }`}
        >
            {status}
        </span>
    );
}

export default StatusBadge;