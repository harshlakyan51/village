import { useEffect, useState } from "react";
import {
  FiX,
  FiClipboard,
  FiHome,
  FiMapPin,
  FiUser,
  FiCalendar,
} from "react-icons/fi";

import "./ComplaintDetailsModal.css";
import { getComplaintById } from "../../../services/complaint";

function ComplaintDetailsModal({ open, complaint, onClose }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open || !complaint) return;

    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getComplaintById(complaint._id);

        setDetails(response.data);
      } catch (error) {
        console.error("Error fetching complaint details:", error);

        setError(
          error.response?.data?.message || "Unable to load complaint details.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [open, complaint]);

  if (!open || !complaint) {
    return null;
  }

  const data = details || complaint;

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const statusLabel = {
    PENDING: "Pending",
    IN_PROGRESS: "In Progress",
    RESOLVED: "Resolved",
    REJECTED: "Rejected",
  };

  return (
    <div className="complaint-details-overlay">
      <div className="complaint-details-modal">
        {/* HEADER */}

        <div className="complaint-details-header">
          <div>
            <h2>Complaint Details</h2>
            <p>View complete complaint information</p>
          </div>

          <button className="complaint-details-close" onClick={onClose}>
            <FiX />
          </button>
        </div>

        {/* CONTENT */}

        <div className="complaint-details-content">
          {loading && (
            <div className="complaint-details-loading">
              Loading complaint details...
            </div>
          )}

          {error && <div className="complaint-details-error">{error}</div>}

          {!loading && !error && (
            <>
              {/* TITLE */}

              <div className="complaint-details-title">
                <div className="complaint-details-icon">
                  <FiClipboard />
                </div>

                <div>
                  <h3>{data.title}</h3>

                  <span>{formatDate(data.createdAt)}</span>
                </div>
              </div>

              {/* DESCRIPTION */}

              <div className="complaint-details-section">
                <label>Description</label>

                <p>{data.description || "No description provided."}</p>
              </div>

              {/* TAGS */}

              <div className="complaint-details-tags">
                <div>
                  <label>Category</label>

                  <span className="complaint-details-category">
                    {data.category || "Other"}
                  </span>
                </div>

                <div>
                  <label>Priority</label>

                  <span
                    className={`complaint-details-priority ${data.priority?.toLowerCase()}`}
                  >
                    {data.priority || "Medium"}
                  </span>
                </div>

                <div>
                  <label>Status</label>

                  <span
                    className={`complaint-details-status ${data.status?.toLowerCase()}`}
                  >
                    {statusLabel[data.status] || data.status}
                  </span>
                </div>
              </div>

              {/* INFORMATION */}

              <div className="complaint-details-info-grid">
                <div className="complaint-info-item">
                  <FiHome />

                  <div>
                    <label>Household</label>

                    <span>{data.householdId?.houseNumber || "—"}</span>
                  </div>
                </div>

                <div className="complaint-info-item">
                  <FiMapPin />

                  <div>
                    <label>Ward</label>

                    <span>{data.ward?.name || "—"}</span>
                  </div>
                </div>

                <div className="complaint-info-item">
                  <FiUser />

                  <div>
                    <label>Raised By</label>

                    <span>{data.raisedBy?.name || "—"}</span>
                  </div>
                </div>

                <div className="complaint-info-item">
                  <FiCalendar />

                  <div>
                    <label>Raised On</label>

                    <span>{formatDate(data.createdAt)}</span>
                  </div>
                </div>
              </div>

              {/* RESOLVED */}

              {data.resolvedAt && (
                <div className="complaint-resolved-info">
                  <FiCalendar />

                  <span>Resolved on {formatDate(data.resolvedAt)}</span>
                </div>
              )}
            </>
          )}
        </div>

        {/* FOOTER */}

        <div className="complaint-details-footer">
          <button className="complaint-details-close-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ComplaintDetailsModal;
