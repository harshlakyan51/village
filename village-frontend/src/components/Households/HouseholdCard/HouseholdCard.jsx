import {
  FiHome,
  FiMapPin,
  FiUser,
  FiUsers,
  FiMoreVertical,
  FiEye,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";

import "./HouseholdCard.css";

function HouseholdCard({
  household,
  onView,
  onEdit,
  onDelete,
  openMenu,
  setOpenMenu,
}) {
  return (
    <div className="household-card">
      {/* House Info */}
      <div className="household-icon">
        <FiHome />
      </div>

      <div className="household-info">
        <h3>{household.houseNumber}</h3>

        <div className="household-detail">
          <FiMapPin />
          <span>
            {household.address}, {household.ward}
          </span>
        </div>

        <div className="household-detail">
          <FiUser />
          <span>
            <strong>Head :</strong> {household.head || "Not Assigned"}
          </span>
        </div>
      </div>

      {/* Members */}
      <div className="household-members">
        <div className="members-count">
          <FiUsers />
          <span>{household.members || 0}</span>
        </div>

        <span>Members</span>
      </div>

      {/* Status */}
      <span className={`household-status ${household.status?.toLowerCase()}`}>
        {household.status}
      </span>

      {/* Actions */}
      <div className="household-actions">
        <button
          className="household-action-btn"
          onClick={(e) => {
            e.stopPropagation();

            setOpenMenu(openMenu === household._id ? null : household._id);
          }}
        >
          <FiMoreVertical />
        </button>

        {openMenu === household._id && (
          <div className="household-action-menu">
            <button onClick={() => onView(household)}>
              <FiEye />
              View
            </button>

            <button onClick={() => onEdit(household)}>
              <FiEdit2 />
              Edit
            </button>

            <button
              className="delete-household-action"
              onClick={() => onDelete(household)}
            >
              <FiTrash2 />
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default HouseholdCard;
