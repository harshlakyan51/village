import {
  FiAlertCircle,
  FiMapPin,
  FiUser,
  FiCalendar,
  FiMoreVertical,
  FiEye,
  FiCheckCircle,
  FiClock,
  FiXCircle,
  FiTrash2,
} from "react-icons/fi";

import "./ComplaintCard.css";

function ComplaintCard({
  complaint,
  onView,
  onStatusChange,
  onDelete,
  openMenu,
  setOpenMenu,
}) {
  const getStatusLabel = (status) => {
    if (!status) return "";

    return status
      .replace("_", " ")
      .toLowerCase()
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  return (
    <div className="complaint-card">
      {/* ICON */}
      <div className="complaint-icon">
        <FiAlertCircle />
      </div>

      {/* MAIN INFORMATION */}
      <div className="complaint-main-info">
        <h3>{complaint.title}</h3>

        <p className="complaint-description">{complaint.description}</p>

        <div className="complaint-meta">
          <span>
            <FiMapPin />
            {complaint.ward?.name || "No Ward"}
          </span>

          <span>
            <FiUser />
            {complaint.raisedBy?.name || "Resident"}
          </span>

          <span>
            <FiCalendar />

            {complaint.createdAt
              ? new Date(complaint.createdAt).toLocaleDateString("en-IN")
              : "—"}
          </span>
        </div>
      </div>

      {/* CATEGORY */}
      <div className="complaint-category">{complaint.category || "Other"}</div>

      {/* PRIORITY */}
      <span
        className={`complaint-priority ${complaint.priority?.toLowerCase()}`}
      >
        {complaint.priority || "Medium"}
      </span>

      {/* STATUS */}
      <span className={`complaint-status ${complaint.status?.toLowerCase()}`}>
        {getStatusLabel(complaint.status)}
      </span>

      {/* ACTION MENU */}
      <div className="complaint-action-container">
        <button
          className="complaint-action-btn"
          onClick={(e) => {
            e.stopPropagation();

            setOpenMenu(openMenu === complaint._id ? null : complaint._id);
          }}
        >
          <FiMoreVertical />
        </button>

        {openMenu === complaint._id && (
          <div className="complaint-action-menu">
            {/* VIEW */}
            <button
              onClick={() => {
                setOpenMenu(null);
                onView(complaint);
              }}
            >
              <FiEye />
              View
            </button>

            {/* MARK IN PROGRESS */}
            {complaint.status !== "IN_PROGRESS" && (
              <button onClick={() => onStatusChange(complaint, "IN_PROGRESS")}>
                <FiClock />
                In Progress
              </button>
            )}

            {/* MARK RESOLVED */}
            {complaint.status !== "RESOLVED" && (
              <button onClick={() => onStatusChange(complaint, "RESOLVED")}>
                <FiCheckCircle />
                Resolved
              </button>
            )}

            {/* REJECT */}
            {complaint.status !== "REJECTED" && (
              <button onClick={() => onStatusChange(complaint, "REJECTED")}>
                <FiXCircle />
                Reject
              </button>
            )}

            {/* DELETE */}
            <button
              className="delete-complaint-action"
              onClick={() => {
                setOpenMenu(null);
                onDelete(complaint);
              }}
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

export default ComplaintCard;
