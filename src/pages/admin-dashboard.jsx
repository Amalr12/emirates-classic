import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArchive,
  FaCheck,
  FaEnvelope,
  FaEnvelopeOpen,
  FaEye,
  FaInbox,
  FaPhone,
  FaSearch,
  FaSyncAlt,
  FaTimes,
  FaTrash
} from "react-icons/fa";
import { toast } from "react-toastify";
import Navbar from "../components/navbar";
import {
  deleteEnquiryAPI,
  getAdminEnquiriesAPI,
  updateEnquiryStatusAPI
} from "../services/allApi";
import { clearAuthSession, getStoredUser } from "../utils/authStorage";

const FILTER_TABS = [
  { key: "all", label: "All Enquiries" },
  { key: "new", label: "New Messages" },
  { key: "read", label: "Read Messages" },
  { key: "archived", label: "Archived Messages" }
];

const STATUS_STYLES = {
  new: "bg-amber-500/20 text-amber-300 border border-amber-500/40",
  read: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40",
  archived: "bg-zinc-700/60 text-zinc-300 border border-zinc-500/40"
};

const STATUS_LABELS = {
  new: "New",
  read: "Read",
  archived: "Archived"
};

const formatDateTime = (dateValue) => {
  if (!dateValue) return "—";
  try {
    return new Date(dateValue).toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return "—";
  }
};

export default function Admindash() {
  const navigate = useNavigate();
  const currentUser = getStoredUser();

  const [enquiries, setEnquiries] = useState([]);
  const [counts, setCounts] = useState({ all: 0, new: 0, read: 0, archived: 0 });
  const [activeStatus, setActiveStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [refreshTick, setRefreshTick] = useState(0);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const triggerRefresh = () => {
    setLoading(true);
    setRefreshTick((t) => t + 1);
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const result = await getAdminEnquiriesAPI({
        status: activeStatus,
        search: appliedSearch
      });
      if (cancelled) return;
      setLoading(false);

      if (result.status === 200) {
        setEnquiries(result.data?.enquiries || []);
        setCounts(result.data?.counts || { all: 0, new: 0, read: 0, archived: 0 });
      } else if (result.status === 401) {
        clearAuthSession();
        toast.error("Session expired. Please sign in as an administrator.");
        navigate("/admin-login", { replace: true });
      } else if (result.status === 403) {
        toast.error("Administrator access required.");
        navigate("/user-dashboard", { replace: true });
      } else {
        toast.error(result.data?.message || "Failed to load enquiries.");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [activeStatus, appliedSearch, refreshTick, navigate]);

  const handleStatusTabChange = (statusKey) => {
    setLoading(true);
    setActiveStatus(statusKey);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setAppliedSearch(searchTerm);
  };

  const handleStatusUpdate = async (id, nextStatus) => {
    setActionId(id);
    const result = await updateEnquiryStatusAPI(id, nextStatus);
    setActionId(null);

    if (result.status === 200) {
      const updated = result.data?.enquiry;
      toast.success(result.data?.message || `Enquiry updated to ${nextStatus}.`);
      if (selectedEnquiry && selectedEnquiry._id === id && updated) {
        setSelectedEnquiry(updated);
      }
      triggerRefresh();
    } else if (result.status === 401 || result.status === 403) {
      clearAuthSession();
      toast.error("Unauthorized action. Please log in again.");
      navigate("/admin-login", { replace: true });
    } else {
      toast.error(result.data?.message || "Failed to update enquiry status.");
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    const id = deleteTarget._id;
    setActionId(id);
    const result = await deleteEnquiryAPI(id);
    setActionId(null);

    if (result.status === 200) {
      toast.success(result.data?.message || "Enquiry permanently deleted.");
      if (selectedEnquiry && selectedEnquiry._id === id) {
        setSelectedEnquiry(null);
      }
      setDeleteTarget(null);
      triggerRefresh();
    } else if (result.status === 401 || result.status === 403) {
      clearAuthSession();
      toast.error("Unauthorized action. Please log in again.");
      navigate("/admin-login", { replace: true });
    } else {
      toast.error(result.data?.message || "Failed to delete enquiry.");
    }
  };

  return (
    <div className="min-h-screen bg-black text-[#e9dfd0]">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#c69b50]">
              Emirates Classic Administration
            </p>
            <h1 className="text-2xl md:text-3xl font-bold mt-1">
              Enquiry Management Dashboard
            </h1>
            <p className="text-sm text-zinc-400 mt-1">
              Signed in as{" "}
              <span className="text-[#c69b50] font-medium">
                {currentUser?.username || currentUser?.email}
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={triggerRefresh}
            disabled={loading}
            className="self-start md:self-auto flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 border border-[#c69b50]/40 text-[#c69b50] hover:bg-zinc-800 text-sm font-medium transition-colors cursor-pointer disabled:opacity-50"
          >
            <FaSyncAlt className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {/* KPI Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5">
            <div className="flex items-center justify-between text-zinc-400 text-xs uppercase tracking-wider">
              <span>Total Enquiries</span>
              <FaInbox className="text-[#c69b50] text-base" />
            </div>
            <p className="text-3xl font-bold mt-3 text-[#e9dfd0]">{counts.all}</p>
          </div>

          <div className="bg-zinc-950 border border-amber-500/30 rounded-2xl p-5">
            <div className="flex items-center justify-between text-amber-300 text-xs uppercase tracking-wider">
              <span>New Messages</span>
              <FaEnvelope className="text-amber-400 text-base" />
            </div>
            <p className="text-3xl font-bold mt-3 text-amber-300">{counts.new}</p>
          </div>

          <div className="bg-zinc-950 border border-emerald-500/30 rounded-2xl p-5">
            <div className="flex items-center justify-between text-emerald-300 text-xs uppercase tracking-wider">
              <span>Read Messages</span>
              <FaEnvelopeOpen className="text-emerald-400 text-base" />
            </div>
            <p className="text-3xl font-bold mt-3 text-emerald-300">{counts.read}</p>
          </div>

          <div className="bg-zinc-950 border border-zinc-700 rounded-2xl p-5">
            <div className="flex items-center justify-between text-zinc-400 text-xs uppercase tracking-wider">
              <span>Archived Messages</span>
              <FaArchive className="text-zinc-400 text-base" />
            </div>
            <p className="text-3xl font-bold mt-3 text-zinc-200">{counts.archived}</p>
          </div>
        </div>

        {/* Filter Tabs & Search */}
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 mb-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => {
              const active = activeStatus === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => handleStatusTabChange(tab.key)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#c69b50] text-black"
                      : "bg-zinc-900 text-[#e9dfd0]/80 hover:bg-zinc-800 border border-zinc-800"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs ${
                      active ? "bg-black/20 text-black" : "bg-zinc-800 text-[#c69b50]"
                    }`}
                  >
                    {counts[tab.key] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 w-full lg:w-80">
            <div className="relative flex-1">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-xs" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search name, email, phone..."
                className="w-full bg-zinc-900 border border-zinc-800 text-[#e9dfd0] rounded-xl pl-9 pr-3 py-2 text-sm outline-none focus:border-[#c69b50]"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#c69b50] text-black text-sm font-semibold hover:bg-[#d8af67] cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>

        {/* Enquiries List / Table */}
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden">
          {loading ? (
            <div className="p-12 text-center text-zinc-400 text-sm">
              Loading enquiries...
            </div>
          ) : enquiries.length === 0 ? (
            <div className="p-12 text-center">
              <FaInbox className="text-4xl text-zinc-700 mx-auto mb-3" />
              <p className="text-base font-medium text-[#e9dfd0]">
                No enquiries found
              </p>
              <p className="text-sm text-zinc-500 mt-1">
                {searchTerm
                  ? "Try clearing your search query or switching status tabs."
                  : "Enquiries matching this filter will appear here."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800 bg-zinc-900/60 text-xs uppercase tracking-wider text-zinc-400">
                    <th className="py-3.5 px-4">Sender</th>
                    <th className="py-3.5 px-4">Contact</th>
                    <th className="py-3.5 px-4">Message</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4">Submitted</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/80 text-sm">
                  {enquiries.map((item) => {
                    const busy = actionId === item._id;
                    return (
                      <tr
                        key={item._id}
                        className="hover:bg-zinc-900/40 transition-colors"
                      >
                        <td className="py-4 px-4 align-top">
                          <p className="font-semibold text-[#e9dfd0]">
                            {item.firstName} {item.lastName}
                          </p>
                        </td>
                        <td className="py-4 px-4 align-top">
                          <p className="text-xs text-[#e9dfd0]/90">{item.email}</p>
                          <p className="text-xs text-zinc-400 mt-0.5 flex items-center gap-1">
                            <FaPhone className="text-[10px] text-[#c69b50]" />
                            {item.phone}
                          </p>
                        </td>
                        <td className="py-4 px-4 align-top max-w-xs">
                          <p className="text-zinc-300 text-xs sm:text-sm line-clamp-2">
                            {item.message}
                          </p>
                        </td>
                        <td className="py-4 px-4 align-top">
                          <span
                            className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${
                              STATUS_STYLES[item.status] || STATUS_STYLES.new
                            }`}
                          >
                            {STATUS_LABELS[item.status] || item.status}
                          </span>
                        </td>
                        <td className="py-4 px-4 align-top text-xs text-zinc-400 whitespace-nowrap">
                          {formatDateTime(item.createdAt)}
                        </td>
                        <td className="py-4 px-4 align-top">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setSelectedEnquiry(item)}
                              className="p-2 rounded-lg bg-zinc-900 border border-zinc-700 text-[#e9dfd0] hover:border-[#c69b50] hover:text-[#c69b50] cursor-pointer"
                              title="View Enquiry Details"
                            >
                              <FaEye className="text-xs" />
                            </button>

                            {item.status !== "read" && (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => handleStatusUpdate(item._id, "read")}
                                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25 text-xs font-medium cursor-pointer disabled:opacity-50"
                                title="Mark as Read"
                              >
                                <FaCheck className="text-[10px]" />
                                <span className="hidden sm:inline">
                                  {item.status === "archived" ? "Restore" : "Mark Read"}
                                </span>
                              </button>
                            )}

                            {item.status !== "archived" && (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => handleStatusUpdate(item._id, "archived")}
                                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-200 hover:bg-zinc-700 text-xs font-medium cursor-pointer disabled:opacity-50"
                                title="Archive Enquiry"
                              >
                                <FaArchive className="text-[10px]" />
                                <span className="hidden sm:inline">Archive</span>
                              </button>
                            )}

                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => setDeleteTarget(item)}
                              className="p-2 rounded-lg bg-rose-500/15 border border-rose-500/40 text-rose-300 hover:bg-rose-500/25 cursor-pointer disabled:opacity-50"
                              title="Delete Permanently"
                            >
                              <FaTrash className="text-xs" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Enquiry Detail Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-zinc-950 border border-[#c69b50]/40 rounded-2xl max-w-xl w-full p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
              <div>
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold mb-2 ${
                    STATUS_STYLES[selectedEnquiry.status] || STATUS_STYLES.new
                  }`}
                >
                  {STATUS_LABELS[selectedEnquiry.status] || selectedEnquiry.status}
                </span>
                <h2 className="text-xl font-bold text-[#e9dfd0]">
                  {selectedEnquiry.firstName} {selectedEnquiry.lastName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 cursor-pointer"
                aria-label="Close modal"
              >
                <FaTimes />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="bg-zinc-900/70 rounded-xl p-3 border border-zinc-800">
                  <p className="text-xs text-zinc-400">Email Address</p>
                  <p className="text-[#e9dfd0] font-medium mt-0.5 break-all">
                    {selectedEnquiry.email}
                  </p>
                </div>
                <div className="bg-zinc-900/70 rounded-xl p-3 border border-zinc-800">
                  <p className="text-xs text-zinc-400">Phone Number</p>
                  <p className="text-[#e9dfd0] font-medium mt-0.5">
                    {selectedEnquiry.phone}
                  </p>
                </div>
              </div>

              <div className="bg-zinc-900/70 rounded-xl p-4 border border-zinc-800">
                <p className="text-xs text-zinc-400 mb-1.5">Enquiry Message</p>
                <p className="text-[#e9dfd0] whitespace-pre-wrap leading-relaxed">
                  {selectedEnquiry.message}
                </p>
              </div>

              <div className="grid sm:grid-cols-3 gap-2 text-xs text-zinc-400 pt-1">
                <div>
                  <span className="block text-zinc-500">Submitted</span>
                  {formatDateTime(selectedEnquiry.createdAt)}
                </div>
                <div>
                  <span className="block text-zinc-500">Read At</span>
                  {formatDateTime(selectedEnquiry.readAt)}
                </div>
                <div>
                  <span className="block text-zinc-500">Archived At</span>
                  {formatDateTime(selectedEnquiry.archivedAt)}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-800 flex flex-wrap items-center justify-end gap-2">
              {selectedEnquiry.status !== "new" && (
                <button
                  type="button"
                  disabled={actionId === selectedEnquiry._id}
                  onClick={() => handleStatusUpdate(selectedEnquiry._id, "new")}
                  className="px-3.5 py-2 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 hover:bg-amber-500/25 text-xs font-semibold cursor-pointer"
                >
                  Mark as New
                </button>
              )}

              {selectedEnquiry.status !== "read" && (
                <button
                  type="button"
                  disabled={actionId === selectedEnquiry._id}
                  onClick={() => handleStatusUpdate(selectedEnquiry._id, "read")}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/30 text-xs font-semibold cursor-pointer"
                >
                  <FaCheck />
                  Mark as Read
                </button>
              )}

              {selectedEnquiry.status !== "archived" && (
                <button
                  type="button"
                  disabled={actionId === selectedEnquiry._id}
                  onClick={() => handleStatusUpdate(selectedEnquiry._id, "archived")}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-zinc-200 hover:bg-zinc-700 text-xs font-semibold cursor-pointer"
                >
                  <FaArchive />
                  Archive
                </button>
              )}

              <button
                type="button"
                disabled={actionId === selectedEnquiry._id}
                onClick={() => setDeleteTarget(selectedEnquiry)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 hover:bg-rose-500/30 text-xs font-semibold cursor-pointer"
              >
                <FaTrash />
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Permanent Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-zinc-950 border border-rose-500/40 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-[#e9dfd0]">
              Delete Enquiry Permanently?
            </h3>
            <p className="text-sm text-zinc-400 mt-2">
              Are you sure you want to permanently delete the enquiry from{" "}
              <span className="text-[#e9dfd0] font-semibold">
                {deleteTarget.firstName} {deleteTarget.lastName}
              </span>
              ? This action cannot be undone.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-sm text-[#e9dfd0] hover:bg-zinc-800 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={actionId === deleteTarget._id}
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold cursor-pointer disabled:opacity-50"
              >
                {actionId === deleteTarget._id ? "Deleting..." : "Delete Permanently"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
