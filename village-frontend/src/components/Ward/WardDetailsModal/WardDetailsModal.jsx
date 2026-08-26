import { useEffect, useState } from "react";
import { FiX, FiMapPin, FiHome, FiUsers } from "react-icons/fi";

import "./WardDetailsModal.css";
import { getWardById } from "../../../services/ward";

function WardDetailsModal({ open, ward, onClose }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open || !ward) return;

    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getWardById(ward._id);

        setDetails(response.data);
      } catch (error) {
        console.error("Error fetching ward details:", error);

        setError(
          error.response?.data?.message || "Unable to load ward details.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [open, ward]);

  if (!open || !ward) {
    return null;
  }

  return (
    <div className="ward-details-overlay">
      <div className="ward-details-modal">
        {/* HEADER */}

        <div className="ward-details-header">
          <div>
            <h2>Ward Details</h2>
            <p>View ward information and statistics</p>
          </div>

          <button className="ward-details-close" onClick={onClose}>
            <FiX />
          </button>
        </div>

        {/* CONTENT */}

        <div className="ward-details-content">
          {loading && (
            <div className="ward-details-loading">Loading ward details...</div>
          )}

          {error && <div className="ward-details-error">{error}</div>}

          {!loading && !error && details && (
            <>
              {/* WARD INFO */}

              <div className="ward-details-info">
                <div className="ward-details-icon">
                  <FiMapPin />
                </div>

                <div>
                  <h3>{details.ward?.name || ward.wardName}</h3>

                  <span>
                    Code: {details.ward?.code || ward.wardCode || "—"}
                  </span>
                </div>
              </div>

              {/* DESCRIPTION */}

              <div className="ward-details-description">
                <label>Description</label>

                <p>{details.ward?.description || "No description provided."}</p>
              </div>

              {/* STATISTICS */}

              <div className="ward-details-stats">
                <div className="ward-details-stat">
                  <div className="ward-details-stat-icon">
                    <FiHome />
                  </div>

                  <div>
                    <strong>{details.householdCount || 0}</strong>

                    <span>Households</span>
                  </div>
                </div>

                <div className="ward-details-stat">
                  <div className="ward-details-stat-icon">
                    <FiUsers />
                  </div>

                  <div>
                    <strong>{details.population || 0}</strong>

                    <span>Population</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* FOOTER */}

        <div className="ward-details-footer">
          <button className="ward-details-close-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default WardDetailsModal;
