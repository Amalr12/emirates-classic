import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaSyncAlt } from "react-icons/fa";
import { toast } from "react-toastify";
import Contactform from "../components/contactform";
import Navbar from "../components/navbar";
import { getMyEnquiriesAPI } from "../services/allApi";
import { clearAuthSession, getStoredUser } from "../utils/authStorage";

const STATUS_BADGES = {
  new: "bg-amber-500/20 text-amber-300 border border-amber-500/40",
  read: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40",
  archived: "bg-zinc-700/60 text-zinc-300 border border-zinc-500/40"
};

export default function Userdash() {
  const navigate = useNavigate();
  const user = getStoredUser();
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshTick, setRefreshTick] = useState(0);

  const triggerRefresh = () => {
    setLoading(true);
    setRefreshTick((t) => t + 1);
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const result = await getMyEnquiriesAPI();
      if (cancelled) return;
      setLoading(false);

      if (result.status === 200) {
        setEnquiries(result.data?.enquiries || []);
      } else if (result.status === 401) {
        clearAuthSession();
        toast.error("Session expired. Please sign in again.");
        navigate("/login", { replace: true });
      } else {
        toast.error(result.data?.message || "Failed to load your enquiries.");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [refreshTick, navigate]);

  return (
    <div className="min-h-screen bg-black text-[#e9dfd0]">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        <div className="bg-zinc-950 border border-[#c69b50]/30 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#c69b50]">
              Client Portal
            </p>
            <h1 className="text-2xl font-bold mt-1">
              Welcome, {user?.username || user?.email}
            </h1>
            <p className="text-sm text-zinc-400 mt-1">
              Submit a new business enquiry or track the status of your previous submissions.
            </p>
          </div>
          <button
            type="button"
            onClick={triggerRefresh}
            disabled={loading}
            className="self-start sm:self-auto flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 border border-[#c69b50]/40 text-[#c69b50] hover:bg-zinc-800 text-sm font-medium cursor-pointer"
          >
            <FaSyncAlt className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {/* User's Submitted Enquiries */}
        <section className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <FaEnvelope className="text-[#c69b50]" />
            <h2 className="text-lg font-semibold">My Submitted Enquiries</h2>
          </div>

          {loading ? (
            <p className="text-sm text-zinc-400 py-6">Loading your enquiries...</p>
          ) : enquiries.length === 0 ? (
            <p className="text-sm text-zinc-400 py-6">
              You have not submitted any enquiries yet. Use the form below to reach out to our team.
            </p>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {enquiries.map((item) => (
                <div
                  key={item._id}
                  className="bg-zinc-900/70 border border-zinc-800 rounded-xl p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#e9dfd0]">
                      {item.firstName} {item.lastName}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${
                        STATUS_BADGES[item.status] || STATUS_BADGES.new
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400">
                    {item.email} • {item.phone}
                  </p>
                  <p className="text-sm text-zinc-300 leading-relaxed">{item.message}</p>
                  <p className="text-[11px] text-zinc-500">
                    Submitted: {new Date(item.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Submit Enquiry Section */}
        <div className="border border-zinc-800 rounded-2xl overflow-hidden">
          <Contactform onSubmitted={triggerRefresh} />
        </div>
      </main>
    </div>
  );
}
