import { useState } from "react";
import { FaRegUserCircle, FaShieldAlt } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { loginAPI, registerAPI } from "../services/allApi";
import {
    getDashboardPathForUser,
    isAdminUser,
    saveAuthSession
} from "../utils/authStorage";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const getErrorMessage = (result, fallback) => {
    const data = result?.response?.data ?? result?.data;
    if (typeof data === "string" && data.trim()) return data;
    if (data?.message) return data.message;
    return fallback;
};

export default function Auth({ register = false, adminMode = false }) {
    const [userDetails, setUserDetails] = useState({
        username: "",
        email: "",
        password: ""
    });
    const [submitting, setSubmitting] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();

    const handleRegister = async () => {
        const username = userDetails.username.trim();
        const email = userDetails.email.trim().toLowerCase();
        const password = userDetails.password;

        if (!username || !email || !password) {
            toast.warning("Please fill in all required fields.");
            return;
        }
        if (username.length < 2) {
            toast.warning("Username must be at least 2 characters.");
            return;
        }
        if (!EMAIL_REGEX.test(email)) {
            toast.warning("Please enter a valid email address.");
            return;
        }
        if (password.length < 6) {
            toast.warning("Password must be at least 6 characters.");
            return;
        }

        setSubmitting(true);
        const result = await registerAPI({ username, email, password });
        setSubmitting(false);

        if (result.status >= 200 && result.status < 300) {
            toast.success("Registered successfully! Please sign in.");
            setUserDetails({ username: "", email: "", password: "" });
            navigate("/login");
        } else if (result.status === 400 || result.status === 406) {
            toast.warning(getErrorMessage(result, "Unable to register with these details."));
        } else {
            toast.error(getErrorMessage(result, "Unable to connect to the server. Please try again."));
        }
    };

    const handleLogin = async () => {
        const email = userDetails.email.trim().toLowerCase();
        const password = userDetails.password;

        if (!email || !password) {
            toast.warning("Please enter both email and password.");
            return;
        }
        if (!EMAIL_REGEX.test(email)) {
            toast.warning("Please enter a valid email address.");
            return;
        }

        setSubmitting(true);
        const result = await loginAPI({ email, password });
        setSubmitting(false);

        if (result.status >= 200 && result.status < 300) {
            const user = result.data?.existingUser || result.data?.user;
            const token = result.data?.token;

            if (!user || !token) {
                toast.error("Invalid authentication response from server.");
                return;
            }

            if (adminMode && !isAdminUser(user)) {
                toast.error("Access denied. This portal is restricted to administrators.");
                return;
            }

            saveAuthSession(user, token);
            setUserDetails({ username: "", email: "", password: "" });
            toast.success(`Welcome back, ${user.username || user.email}!`);

            const defaultDest = getDashboardPathForUser(user);
            const fromPath = location.state?.from;
            const destination =
                fromPath && (!fromPath.startsWith("/admin") || isAdminUser(user))
                    ? fromPath
                    : defaultDest;

            navigate(destination, { replace: true });
        } else if (result.status === 400 || result.status === 403 || result.status === 406) {
            toast.warning(getErrorMessage(result, "Invalid credentials."));
        } else {
            toast.error(getErrorMessage(result, "Unable to connect to the server. Please try again."));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (submitting) return;
        if (register) {
            handleRegister();
        } else {
            handleLogin();
        }
    };

    return (
        <div className="min-h-screen bg-black text-[#e9dfd0] py-10 w-full flex justify-center items-center flex-col px-4">
            <div className="w-full max-w-md">
                <form
                    onSubmit={handleSubmit}
                    className="bg-zinc-950 border border-[#c69b50]/40 p-8 sm:p-10 rounded-2xl shadow-2xl flex justify-center items-center flex-col w-full"
                >
                    <div className="w-16 h-16 rounded-full border border-[#c69b50] bg-[#c69b50]/10 flex justify-center items-center text-[#c69b50]">
                        {adminMode ? (
                            <FaShieldAlt className="text-3xl" />
                        ) : (
                            <FaRegUserCircle className="text-4xl" />
                        )}
                    </div>

                    <p className="text-[11px] uppercase tracking-[0.25em] text-[#c69b50] mt-4">
                        Emirates Classic
                    </p>

                    <h1 className="text-[#e9dfd0] text-2xl font-bold mt-1 mb-6">
                        {register ? "Create Account" : adminMode ? "Admin Portal Login" : "Sign In"}
                    </h1>

                    {register && (
                        <div className="my-2 w-full">
                            <label className="text-[#e9dfd0] text-sm font-medium block mb-1">
                                Username
                            </label>
                            <input
                                value={userDetails.username}
                                onChange={(e) => setUserDetails({ ...userDetails, username: e.target.value })}
                                type="text"
                                placeholder="Enter your username"
                                className="w-full bg-[#e9dfd0] rounded-xl p-3 text-black outline-none focus:ring-2 focus:ring-[#c69b50]"
                            />
                        </div>
                    )}

                    <div className="my-2 w-full">
                        <label className="text-[#e9dfd0] text-sm font-medium block mb-1">
                            Email Address
                        </label>
                        <input
                            value={userDetails.email}
                            onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })}
                            type="email"
                            placeholder={adminMode ? "admin@gmail.com" : "Enter your email"}
                            className="w-full bg-[#e9dfd0] rounded-xl p-3 text-black outline-none focus:ring-2 focus:ring-[#c69b50]"
                        />
                    </div>

                    <div className="my-2 w-full">
                        <label className="text-[#e9dfd0] text-sm font-medium block mb-1">
                            Password
                        </label>
                        <input
                            value={userDetails.password}
                            onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })}
                            type="password"
                            placeholder="Enter your password"
                            className="w-full bg-[#e9dfd0] rounded-xl p-3 text-black outline-none focus:ring-2 focus:ring-[#c69b50]"
                        />
                    </div>

                    <div className="my-5 w-full">
                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full bg-[#c69b50] hover:bg-[#d8af67] disabled:opacity-60 cursor-pointer p-3 rounded-xl text-black font-semibold transition-colors"
                        >
                            {submitting
                                ? "Please wait..."
                                : register
                                    ? "Register"
                                    : adminMode
                                        ? "Sign In as Admin"
                                        : "Login"}
                        </button>
                    </div>

                    {!adminMode && (
                        <div className="text-[#e9dfd0]/80 text-sm">
                            {register ? (
                                <p>
                                    Already have an account?{" "}
                                    <Link to="/login" className="text-[#c69b50] underline font-medium">
                                        Login
                                    </Link>
                                </p>
                            ) : (
                                <p>
                                    New here?{" "}
                                    <Link to="/register" className="text-[#c69b50] underline font-medium">
                                        Register
                                    </Link>
                                </p>
                            )}
                        </div>
                    )}

                    <div className="flex items-center gap-4 mt-5 text-xs">
                        <Link to="/" className="text-[#e9dfd0]/70 hover:text-[#c69b50] underline">
                            Back to Home
                        </Link>
                        {!adminMode && !register && (
                            <Link to="/admin-login" className="text-[#c69b50] hover:underline">
                                Admin Portal
                            </Link>
                        )}
                        {adminMode && (
                            <Link to="/login" className="text-[#c69b50] hover:underline">
                                User Login
                            </Link>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
}
