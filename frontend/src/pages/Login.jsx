import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Layers } from "lucide-react";

import useAuth from "../hooks/useAuth";

function Login() {

    const { login } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Handle email and password login
    const handleLogin = async (e) => {

        e.preventDefault();

        setError("");
        setLoading(true);

        try {

            await login(email.trim(), password);

            navigate("/", { replace: true });

        } catch (err) {

            console.error("Login error:", err.code);

            switch (err.code) {

                case "auth/invalid-credential":
                case "auth/wrong-password":
                case "auth/user-not-found":
                    setError("Incorrect email or password.");
                    break;

                case "auth/invalid-email":
                    setError("Please enter a valid email address.");
                    break;

                case "auth/too-many-requests":
                    setError("Too many attempts. Please try again later.");
                    break;

                case "auth/network-request-failed":
                    setError("Check your internet connection.");
                    break;

                default:
                    setError("Unable to sign in. Please try again.");

            }

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="grid min-h-screen bg-white lg:grid-cols-2">

            {/* Branding section */}
            <div className="hidden flex-col justify-center bg-primary p-16 text-white lg:flex">

                <div className="mb-10 flex items-center gap-3">

                    <Layers size={36} />

                    <h1 className="text-3xl font-bold">
                        DevTrack
                    </h1>

                </div>

                <h2 className="max-w-lg text-5xl font-bold leading-tight">
                    Better development starts here.
                </h2>

                <p className="mt-6 max-w-md text-lg text-blue-100">
                    Track issues, collaborate with your team
                    and build better software.
                </p>

            </div>

            {/* Login section */}
            <div className="flex items-center justify-center p-8">

                <div className="w-full max-w-md">

                    {/* Mobile branding */}
                    <div className="mb-8 flex items-center gap-3 lg:hidden">

                        <div className="rounded-xl bg-primary p-2.5 text-white">
                            <Layers size={24} />
                        </div>

                        <span className="text-2xl font-bold text-ink">
                            DevTrack
                        </span>

                    </div>

                    <h2 className="text-3xl font-bold text-ink">
                        Welcome back
                    </h2>

                    <p className="mt-2 text-muted">
                        Sign in to your DevTrack workspace.
                    </p>

                    {/* Error message */}
                    {error && (

                        <p
                            role="alert"
                            className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
                        >
                            {error}
                        </p>

                    )}

                    {/* Login form */}
                    <form
                        onSubmit={handleLogin}
                        className="mt-8 space-y-4"
                    >

                        {/* Email */}
                        <label className="block">

                            <span className="mb-2 block text-sm font-medium">
                                Email address
                            </span>

                            <input
                                type="email"
                                autoComplete="email"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                required
                                disabled={loading}
                                placeholder="you@example.com"
                                className="w-full rounded-lg border border-line p-3 outline-none focus:border-primary"
                            />

                        </label>

                        {/* Password */}
                        <label className="block">

                            <span className="mb-2 block text-sm font-medium">
                                Password
                            </span>

                            <input
                                type="password"
                                autoComplete="current-password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                required
                                disabled={loading}
                                placeholder="Enter your password"
                                className="w-full rounded-lg border border-line p-3 outline-none focus:border-primary"
                            />

                        </label>

                        {/* Submit button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-lg bg-primary p-3 font-medium text-white hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {loading ? "Signing in..." : "Sign in"}
                        </button>

                    </form>

                    {/* Registration link */}
                    <p className="mt-6 text-center text-sm text-muted">

                        Don't have an account?{" "}

                        <Link
                            to="/register"
                            className="font-medium text-primary hover:underline"
                        >
                            Sign up
                        </Link>

                    </p>

                </div>

            </div>

        </div>
    );
}

export default Login;