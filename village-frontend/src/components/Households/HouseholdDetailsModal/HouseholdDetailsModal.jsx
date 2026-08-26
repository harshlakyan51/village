import "./HouseholdDetailsModal.css";
import {
  FiHome,
  FiMapPin,
  FiUser,
  FiUsers,
  FiPhone,
  FiX,
} from "react-icons/fi";

function HouseholdDetailsModal({ open, household, onClose }) {
  if (!open || !household) return null;

  return (
    <div className="household-details-overlay">
      <div className="household-details-modal">
        {/* Header */}

        <div className="household-details-header">
          <div>
            <h2>Household Details</h2>
            <p>View household information</p>
          </div>

          <button className="household-details-close" onClick={onClose}>
            <FiX />
          </button>
        </div>

        {/* Household Basic Info */}

        <div className="household-details-profile">
          <div className="household-details-icon">
            <FiHome />
          </div>

          <div>
            <h3>{household.houseNumber}</h3>

            <span
              className={`household-details-status ${household.status?.toLowerCase()}`}
            >
              {household.status}
            </span>
          </div>
        </div>

        {/* Details */}

        <div className="household-details-grid">
          <div className="household-detail-item">
            <span>Address</span>

            <strong>
              <FiMapPin />
              {household.address || "Not provided"}
            </strong>
          </div>

          <div className="household-detail-item">
            <span>Ward</span>

            <strong>
              {household.ward?.name || household.ward || "Not assigned"}
            </strong>
          </div>

          <div className="household-detail-item">
            <span>Household Head</span>

            <strong>
              <FiUser />
              {household.headMemberId?.name || household.head || "Not Assigned"}
            </strong>
          </div>

          <div className="household-detail-item">
            <span>Contact Number</span>

            <strong>
              <FiPhone />

              {household.contactNumber || "Not provided"}
            </strong>
          </div>
        </div>

        {/* Members */}

        <div className="household-members-section">
          <div className="household-members-title">
            <FiUsers />

            <h3>Members ({household.members?.length || 0})</h3>
          </div>

          {household.members?.length > 0 ? (
            <div className="household-member-list">
              {household.members.map((member) => (
                <div className="household-member-item" key={member._id}>
                  <div className="member-avatar">
                    {member.name?.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <strong>{member.name}</strong>

                    <span>{member.relation || "Not specified"}</span>
                  </div>

                  {member.isHead && (
                    <span className="household-head-badge">Head</span>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="no-household-members">
              No members assigned to this household.
            </p>
          )}
        </div>

        {/* Footer */}

        <div className="household-details-footer">
          <button className="household-details-close-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default HouseholdDetailsModal;
