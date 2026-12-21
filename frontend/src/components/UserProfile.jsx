import { useState } from "react";
import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

import useAuth from "../hooks/useAuth";

function UserProfile() {

    const { user, developerType, logout } = useAuth();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const name = user?.displayName || "Developer";

    const initials = name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word.charAt(0))
        .join("")
        .toUpperCase();

    const handleLogout = async () => {

        try {

            setLoading(true);
            setError("");

            await logout();

            navigate("/login", { replace: true });

        } catch {

            setError("Unable to log out. Please try again.");

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="border-t border-line p-4">

            {/* User details */}
            <div className="flex items-center gap-3">

                {/* Avatar */}
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-primary">
                    {initials}
                </div>

                {/* Profile information */}
                <div className="min-w-0 flex-1">

                    {/* Name */}
                    <p
                        title={name}
                        className="truncate text-sm font-semibold text-ink"
                    >
                        {name}
                    </p>

                    {/* Developer type */}
                    <p
                        title={developerType || "Developer"}
                        className="mt-0.5 truncate text-xs font-medium text-primary"
                    >
                        {developerType || "Developer"}
                    </p>

                    {/* Email */}
                    <p
                        title={user?.email}
                        className="mt-0.5 truncate text-xs text-muted"
                    >
                        {user?.email}
                    </p>

                </div>

            </div>

            {/* Error message */}
            {error && (

                <p
                    role="alert"
                    className="mt-3 text-xs text-red-600"
                >
                    {error}
                </p>

            )}

            {/* Logout button */}
            <button
                type="button"
                onClick={handleLogout}
                disabled={loading}
                className="mt-4 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
            >

                <LogOut size={18} />

                {loading ? "Logging out..." : "Logout"}

            </button>

        </div>

    );
}

export default UserProfile;