const priorityStyles = {
    "Low": "bg-slate-100 text-slate-700",

    "Medium": "bg-blue-50 text-blue-700",

    "High": "bg-orange-50 text-orange-700",

    "Critical": "bg-red-50 text-red-700"
};

function PriorityBadge({ priority }) {
    return (
        <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                priorityStyles[priority] || "bg-gray-100 text-gray-600"
            }`}
        >
            {priority}
        </span>
    );
}

export default PriorityBadge;