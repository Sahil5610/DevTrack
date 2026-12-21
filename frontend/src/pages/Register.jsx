import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Layers } from "lucide-react";

import useAuth from "../hooks/useAuth";

const developerTypes = [
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "Mobile App Developer",
    "AI/ML Engineer",
    "DevOps Engineer",
    "QA Engineer",
    "Project Manager",
    "Other"
];

function Register() {

    const navigate = useNavigate();
    const { register } = useAuth();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [developerType, setDeveloperType] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();
        setError("");

        if (!name.trim()) {
            setError("Please enter your full name.");
            return;
        }

        if (!developerTypes.includes(developerType)) {
            setError("Please select your developer type.");
            return;
        }

        if (password.length < 6) {
            setError("Password must contain at least 6 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {

            setLoading(true);

            await register(
                name.trim(),
                email.trim(),
                password,
                developerType
            );

            navigate("/", { replace: true });

        } catch (err) {

            console.error("Registration error:", err.code);

            if (err.code === "auth/email-already-in-use") {

                setError("An account with this email already exists.");

            } else if (err.code === "auth/invalid-email") {

                setError("Please enter a valid email address.");

            } else if (err.code === "auth/weak-password") {

                setError("Please choose a stronger password.");

            } else {

                setError("Unable to create account. Please try again.");

            }

        } finally {

            setLoading(false);

        }
    };

    const inputClass =
        "w-full rounded-lg border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-blue-100";

    return (

        <div className="flex min-h-screen items-center justify-center bg-canvas p-6">

            <div className="w-full max-w-md rounded-2xl border border-line bg-white p-8 shadow-sm">

                {/* Brand */}
                <div className="mb-8 flex items-center gap-3">

                    <div className="rounded-xl bg-primary p-3 text-white">
                        <Layers size={24} />
                    </div>

                    <span className="text-2xl font-bold text-ink">
                        DevTrack
                    </span>

                </div>

                {/* Heading */}
                <h1 className="text-2xl font-bold text-ink">
                    Create your account
                </h1>

                <p className="mb-6 mt-2 text-sm text-muted">
                    Get started with your development workspace.
                </p>

                {/* Error message */}
                {error && (

                    <div
                        role="alert"
                        className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600"
                    >
                        {error}
                    </div>

                )}

                {/* Registration form */}
                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    {/* Full name */}
                    <div>

                        <label
                            htmlFor="name"
                            className="mb-2 block text-sm font-medium text-ink"
                        >
                            Full name
                        </label>

                        <input
                            id="name"
                            type="text"
                            placeholder="Enter your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className={inputClass}
                            maxLength={100}
                            autoComplete="name"
                            disabled={loading}
                            required
                        />

                    </div>

                    {/* Email */}
                    <div>

                        <label
                            htmlFor="email"
                            className="mb-2 block text-sm font-medium text-ink"
                        >
                            Email address
                        </label>

                        <input
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={inputClass}
                            autoComplete="email"
                            disabled={loading}
                            required
                        />

                    </div>

                    {/* Developer type */}
                    <div>

                        <label
                            htmlFor="developerType"
                            className="mb-2 block text-sm font-medium text-ink"
                        >
                            Developer type
                        </label>

                        <select
                            id="developerType"
                            value={developerType}
                            onChange={(e) =>
                                setDeveloperType(e.target.value)
                            }
                            className={inputClass}
                            disabled={loading}
                            required
                        >

                            <option value="">
                                Select your developer type
                            </option>

                            {developerTypes.map((type) => (

                                <option key={type} value={type}>
                                    {type}
                                </option>

                            ))}

                        </select>

                    </div>

                    {/* Password */}
                    <div>

                        <label
                            htmlFor="password"
                            className="mb-2 block text-sm font-medium text-ink"
                        >
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={inputClass}
                            minLength={6}
                            autoComplete="new-password"
                            disabled={loading}
                            required
                        />

                    </div>

                    {/* Confirm password */}
                    <div>

                        <label
                            htmlFor="confirmPassword"
                            className="mb-2 block text-sm font-medium text-ink"
                        >
                            Confirm password
                        </label>

                        <input
                            id="confirmPassword"
                            type="password"
                            placeholder="Confirm your password"
                            value={confirmPassword}
                            onChange={(e) =>
                                setConfirmPassword(e.target.value)
                            }
                            className={inputClass}
                            autoComplete="new-password"
                            disabled={loading}
                            required
                        />

                    </div>

                    {/* Submit button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-primary py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover disabled:opacity-50"
                    >
                        {loading
                            ? "Creating account..."
                            : "Create account"}
                    </button>

                </form>

                {/* Login link */}
                <p className="mt-6 text-center text-sm text-muted">

                    Already have an account?{" "}

                    <Link
                        to="/login"
                        className="font-semibold text-primary hover:underline"
                    >
                        Sign in
                    </Link>

                </p>

            </div>

        </div>

    );
}

export default Register;