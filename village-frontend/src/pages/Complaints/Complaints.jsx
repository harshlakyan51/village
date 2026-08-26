import { useEffect, useState } from "react";
import "./Complaints.css";
import ComplaintDetailsModal from "../../components/Complaints/ComplaintDetailsModal/ComplaintDetailsModal";
import {
  FiSearch,
  FiClipboard,
  FiClock,
  FiLoader,
  FiCheckCircle,
  FiMoreVertical,
  FiEye,
  FiTrash2,
} from "react-icons/fi";

import Sidebar from "../../components/Common/Sidebar/Sidebar";
import CreateComplaintModal from "../../components/Complaints/CreateComplaintModal/CreateComplaintModal";
import ComplaintCard from "../../components/Complaints/ComplaintCard/ComplaintCard";
import {
  getComplaints,
  deleteComplaint,
  updateComplaintStatus,
} from "../../services/complaint";

function Complaints() {
  const [complaints, setComplaints] = useState([]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [priorityFilter, setPriorityFilter] = useState("ALL");
  const [categoryFilter, setCategoryFilter] = useState("ALL");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [openMenu, setOpenMenu] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  // =========================
  // FETCH COMPLAINTS
  // =========================

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getComplaints();

      console.log("COMPLAINTS:", response);

      setComplaints(Array.isArray(response) ? response : response.data || []);
    } catch (error) {
      console.error("Error fetching complaints:", error);

      setError(error.response?.data?.message || "Unable to load complaints.");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // FILTER
  // =========================

  const filteredComplaints = complaints.filter((complaint) => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      complaint.title?.toLowerCase().includes(searchText) ||
      complaint.description?.toLowerCase().includes(searchText) ||
      complaint.householdId?.houseNumber?.toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "ALL" || complaint.status === statusFilter;

    const matchesPriority =
      priorityFilter === "ALL" || complaint.priority === priorityFilter;

    const matchesCategory =
      categoryFilter === "ALL" || complaint.category === categoryFilter;

    return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
  });

  // =========================
  // SUMMARY
  // =========================

  const totalComplaints = complaints.length;

  const pendingComplaints = complaints.filter(
    (complaint) => complaint.status === "PENDING",
  ).length;

  const inProgressComplaints = complaints.filter(
    (complaint) => complaint.status === "IN_PROGRESS",
  ).length;

  const resolvedComplaints = complaints.filter(
    (complaint) => complaint.status === "RESOLVED",
  ).length;

  // =========================
  // DELETE
  // =========================

  const handleDelete = async (complaint) => {
    setOpenMenu(null);

    const confirmed = window.confirm(
      `Are you sure you want to delete "${complaint.title}"?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteComplaint(complaint._id);

      alert("Complaint deleted successfully.");

      await fetchComplaints();
    } catch (error) {
      console.error("Error deleting complaint:", error);

      alert(error.response?.data?.message || "Failed to delete complaint.");
    }
  };

  // =========================
  // STATUS
  // =========================

  const handleStatusChange = async (complaint, status) => {
    try {
      await updateComplaintStatus(complaint._id, status);

      setOpenMenu(null);

      await fetchComplaints();
    } catch (error) {
      console.error("Error updating complaint:", error);

      alert(
        error.response?.data?.message || "Failed to update complaint status.",
      );
    }
  };

  // =========================
  // DATE
  // =========================

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // =========================
  // STATUS LABEL
  // =========================

  const getStatusLabel = (status) => {
    switch (status) {
      case "IN_PROGRESS":
        return "In Progress";

      case "PENDING":
        return "Pending";

      case "RESOLVED":
        return "Resolved";

      case "REJECTED":
        return "Rejected";

      default:
        return status;
    }
  };
  const handleView = (complaint) => {
    setOpenMenu(null);
    setSelectedComplaint(complaint);
  };

  return (
    <div className="complaints-layout">
      {/* SIDEBAR */}

      <aside className="complaints-sidebar">
        <Sidebar />
      </aside>

      {/* MAIN */}

      <main className="complaints-main">
        <div className="complaints-page">
          {/* HEADER */}

          <div className="complaints-page-header">
            <div>
              <h1>Complaints</h1>
              <p>Manage and track complaints raised by village residents</p>
            </div>

            <button
              className="add-complaint-btn"
              onClick={() => setOpenModal(true)}
            >
              + Add Complaint
            </button>
          </div>
          {/* KPI CARDS */}

          <div className="complaint-summary-grid">
            <div className="complaint-summary-card total">
              <div className="complaint-summary-icon">
                <FiClipboard />
              </div>

              <div>
                <h2>{totalComplaints}</h2>
                <p>Total Complaints</p>
              </div>
            </div>

            <div className="complaint-summary-card pending">
              <div className="complaint-summary-icon">
                <FiClock />
              </div>

              <div>
                <h2>{pendingComplaints}</h2>
                <p>Pending</p>
              </div>
            </div>

            <div className="complaint-summary-card progress">
              <div className="complaint-summary-icon">
                <FiLoader />
              </div>

              <div>
                <h2>{inProgressComplaints}</h2>
                <p>In Progress</p>
              </div>
            </div>

            <div className="complaint-summary-card resolved">
              <div className="complaint-summary-icon">
                <FiCheckCircle />
              </div>

              <div>
                <h2>{resolvedComplaints}</h2>
                <p>Resolved</p>
              </div>
            </div>
          </div>

          {/* TOOLBAR */}

          <div className="complaints-toolbar">
            <div className="complaint-search-box">
              <FiSearch />

              <input
                type="text"
                placeholder="Search by complaint, household..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="ALL">All Status</option>

              <option value="PENDING">Pending</option>

              <option value="IN_PROGRESS">In Progress</option>

              <option value="RESOLVED">Resolved</option>

              <option value="REJECTED">Rejected</option>
            </select>

            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
            >
              <option value="ALL">All Priority</option>

              <option value="Low">Low</option>

              <option value="Medium">Medium</option>

              <option value="High">High</option>
            </select>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="ALL">All Categories</option>

              <option value="Water">Water</option>

              <option value="Electricity">Electricity</option>

              <option value="Roads">Roads</option>

              <option value="Garbage">Garbage</option>

              <option value="Street Lights">Street Lights</option>

              <option value="Drainage">Drainage</option>

              <option value="Other">Other</option>
            </select>
          </div>

          {/* COMPLAINT LIST */}

          <div className="complaints-list">
            {loading ? (
              <div className="complaints-empty">
                <h3>Loading complaints...</h3>
                <p>Please wait while complaints are loaded.</p>
              </div>
            ) : error ? (
              <div className="complaints-empty">
                <h3>Unable to load complaints</h3>

                <p>{error}</p>

                <button onClick={fetchComplaints}>Try Again</button>
              </div>
            ) : filteredComplaints.length === 0 ? (
              <div className="complaints-empty">
                <div className="complaints-empty-icon">
                  <FiClipboard />
                </div>

                <h3>
                  {search ||
                  statusFilter !== "ALL" ||
                  priorityFilter !== "ALL" ||
                  categoryFilter !== "ALL"
                    ? "No complaints found"
                    : "No complaints available"}
                </h3>

                <p>
                  {search ||
                  statusFilter !== "ALL" ||
                  priorityFilter !== "ALL" ||
                  categoryFilter !== "ALL"
                    ? "Try changing your filters."
                    : "Complaints raised by residents will appear here."}
                </p>
              </div>
            ) : (
              filteredComplaints.map((complaint) => (
                <ComplaintCard
                  key={complaint._id}
                  complaint={complaint}
                  onView={handleView}
                  onDelete={handleDelete}
                  onStatusChange={handleStatusChange}
                  openMenu={openMenu}
                  setOpenMenu={setOpenMenu}
                />
              ))
            )}
          </div>

          {/* FOOTER */}

          {!loading && !error && (
            <div className="complaints-pagination">
              Showing {filteredComplaints.length} of {complaints.length}{" "}
              Complaints
            </div>
          )}
        </div>
      </main>
      <ComplaintDetailsModal
        open={!!selectedComplaint}
        complaint={selectedComplaint}
        onClose={() => setSelectedComplaint(null)}
      />
      <CreateComplaintModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        refreshComplaints={fetchComplaints}
      />
    </div>
  );
}

export default Complaints;
