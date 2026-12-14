import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaChartBar, FaHome, FaSignOutAlt, FaUserCircle, FaBars, FaTimes, FaSignInAlt } from "react-icons/fa";
import {
    clearAuthSession,
    getDashboardPathForUser,
    getStoredUser,
    isAdminUser
} from "../utils/authStorage";
import { FaChevronDown } from "react-icons/fa";

export default function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();
    const user = getStoredUser();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        clearAuthSession();
        setMobileMenuOpen(false);
        navigate("/login", { replace: true });
    };

    const handleSectionNav = (sectionId) => {
        setMobileMenuOpen(false);
        if (location.pathname !== "/") {
            navigate("/", { state: { scrollTo: sectionId } });
            return;
        }
        const el = document.getElementById(sectionId);
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    };

    const admin = isAdminUser(user);
    const portalPath = getDashboardPathForUser(user);
    const isActive = (path) => location.pathname === path;

    return (
        <nav className="sticky top-0 z-50 bg-black/90 text-[#e9dfd0] backdrop-blur-sm border-b border-[#c69b50]/25">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Brand & Links */}
                    <div className="flex items-center gap-6 text-sm">
                       
                        <div className="hidden md:flex items-center gap-5">
                            <Link
                                to="/"
                                className={`hover:text-[#c69b50] transition-colors ${isActive("/") ? "text-[#c69b50]" : ""}`}
                            >
                                <div className="flex items-center gap-2"><h1>Home</h1>  <FaChevronDown /></div>
                               
                            </Link>
                            <button
                                type="button"
                                onClick={() => handleSectionNav("about")}
                                className="hover:text-[#c69b50] transition-colors cursor-pointer"
                            >
                                <div className="flex items-center gap-2"><h1>About</h1>  <FaChevronDown /></div>
                            </button>
                            <button
                                type="button"
                                onClick={() => handleSectionNav("contact")}
                                className="hover:text-[#c69b50] transition-colors cursor-pointer"
                            >
                              <div className="flex items-center gap-2"><h1>Contact</h1>  <FaChevronDown /></div>
                            </button>
                            <button
                                type="button"
                                onClick={() => handleSectionNav("services")}
                                className="hover:text-[#c69b50] transition-colors cursor-pointer"
                            >
                                <div className="flex items-center gap-2"><h1>Services</h1>  <FaChevronDown /></div>
                            </button>
                        </div>
                    </div>

                    {/* Desktop Auth Controls */}
                    <div className="hidden md:flex items-center gap-3">
                        {user ? (
                            <div className="flex items-center gap-3">
                                <Link
                                    to={portalPath}
                                    className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                                        isActive(portalPath)
                                            ? "bg-[#c69b50] text-black"
                                            : "bg-[#c69b50]/15 text-[#c69b50] border border-[#c69b50]/40 hover:bg-[#c69b50]/25"
                                    }`}
                                >
                                    <FaChartBar />
                                    {admin ? "Admin Dashboard" : "User Dashboard"}
                                </Link>
                                <div className="flex items-center gap-2 bg-zinc-900 px-3 py-1.5 rounded-full border border-zinc-700">
                                    <FaUserCircle className="text-[#c69b50] text-base" />
                                    <span className="text-xs font-medium text-[#e9dfd0] max-w-[140px] truncate">
                                        {user.username || user.email}
                                    </span>
                                    <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-[#c69b50]/20 text-[#c69b50]">
                                        {admin ? "Admin" : "User"}
                                    </span>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="flex items-center gap-1.5 text-xs font-medium text-rose-400 hover:text-rose-300 px-3 py-1.5 rounded-lg border border-rose-500/30 hover:bg-rose-500/10 transition-colors cursor-pointer"
                                    title="Sign Out"
                                >
                                    <FaSignOutAlt />
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Link
                                    to="/admin-login"
                                    className="text-xs font-medium text-[#e9dfd0]/80 hover:text-[#c69b50] px-3 py-1.5 rounded-lg transition-colors"
                                >
                                    Admin Portal
                                </Link>
                                <Link
                                    to="/login"
                                    className="flex items-center gap-1.5 text-xs font-semibold bg-[#c69b50] text-black hover:bg-[#d8af67] px-4 py-1.5 rounded-full transition-colors"
                                >
                                    <FaSignInAlt />
                                    Sign In
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Hamburger */}
                    <div className="md:hidden flex items-center">
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-2 rounded-lg text-[#e9dfd0] hover:text-[#c69b50] focus:outline-none"
                            aria-label="Toggle menu"
                        >
                            {mobileMenuOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
                        </button>
                    </div>
                </div>
            </div>

            {mobileMenuOpen && (
                <div className="md:hidden border-t border-[#c69b50]/20 bg-zinc-950 px-4 pt-3 pb-4 space-y-2">
                    <Link
                        to="/"
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium ${
                            isActive("/") ? "bg-[#c69b50] text-black font-semibold" : "text-[#e9dfd0] hover:bg-zinc-900"
                        }`}
                    >
                        <FaHome />
                        Home
                    </Link>
                    <button
                        type="button"
                        onClick={() => handleSectionNav("contact")}
                        className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-[#e9dfd0] hover:bg-zinc-900"
                    >
                        Enquiry Form
                    </button>
                    {user ? (
                        <>
                            <Link
                                to={portalPath}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium ${
                                    isActive(portalPath)
                                        ? "bg-[#c69b50] text-black font-semibold"
                                        : "text-[#c69b50] hover:bg-zinc-900"
                                }`}
                            >
                                <FaChartBar />
                                {admin ? "Admin Dashboard" : "User Dashboard"}
                            </Link>
                            <div className="pt-3 border-t border-zinc-800 flex items-center justify-between">
                                <div className="flex items-center gap-2 text-xs text-[#e9dfd0] font-medium">
                                    <FaUserCircle className="text-[#c69b50] text-base" />
                                    <span className="truncate max-w-[200px]">{user.username || user.email}</span>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="flex items-center gap-1 text-xs text-rose-400 font-medium hover:underline"
                                >
                                    <FaSignOutAlt />
                                    Logout
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="pt-2 flex flex-col gap-2">
                            <Link
                                to="/login"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold bg-[#c69b50] text-black"
                            >
                                <FaSignInAlt />
                                Sign In
                            </Link>
                            <Link
                                to="/admin-login"
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-center px-3 py-2 rounded-lg text-xs text-[#e9dfd0]/80 border border-zinc-800"
                            >
                                Admin Portal Login
                            </Link>
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
}
