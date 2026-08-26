import "./ViewMemberModal.css";

function ViewMemberModal({ open, onClose, member }) {
  if (!open || !member) return null;

  return (
    <div className="member-view-overlay" onClick={onClose}>
      <div className="member-view-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}

        <div className="member-view-header">
          <div>
            <h2>Member Details</h2>
            <p>View member information</p>
          </div>

          <button className="member-view-close" onClick={onClose}>
            ×
          </button>
        </div>

        {/* Profile */}

        <div className="member-view-profile">
          <div className="member-view-avatar">
            {member.name?.charAt(0)?.toUpperCase()}
          </div>

          <div>
            <h3>{member.name}</h3>

            {member.isHead && (
              <span className="member-head-label">Household Head</span>
            )}
          </div>
        </div>

        {/* Details */}

        <div className="member-details-grid">
          <div className="member-detail">
            <span>Age</span>
            <strong>{member.age}</strong>
          </div>

          <div className="member-detail">
            <span>Gender</span>
            <strong>{member.gender}</strong>
          </div>

          <div className="member-detail">
            <span>Contact Number</span>
            <strong>{member.contactNumber || "Not provided"}</strong>
          </div>

          <div className="member-detail">
            <span>Relation</span>
            <strong>{member.relation || "Not specified"}</strong>
          </div>

          <div className="member-detail">
            <span>Ward</span>
            <strong>{member.ward?.name || "No Ward"}</strong>
          </div>

          <div className="member-detail">
            <span>Household</span>
            <strong>{member.householdId?.houseNumber || "Not Assigned"}</strong>
          </div>

          <div className="member-detail">
            <span>Member Status</span>

            <span
              className={
                member.isActive
                  ? "member-status active"
                  : "member-status inactive"
              }
            >
              {member.isActive ? "Active" : "Inactive"}
            </span>
          </div>

          <div className="member-detail">
            <span>Login Access</span>

            <strong>{member.canLogin ? "Enabled" : "Disabled"}</strong>
          </div>
        </div>

        {/* Footer */}

        <div className="member-view-footer">
          <button className="member-close-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ViewMemberModal;
