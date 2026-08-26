import { FiClipboard } from "react-icons/fi";
import "./RecentComplaints.css";

function RecentComplaints({ complaints }) {
  return (
    <div className="activity-card">
      <div className="activity-card-header">
        <h3>Recent Complaints</h3>
      </div>

      {complaints.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <FiClipboard />
          </div>

          <h4>No complaints found</h4>

          <p>Complaints will appear here once residents start creating them.</p>
        </div>
      ) : (
        <div className="activity-list">{/* We'll populate this later */}</div>
      )}

      <div className="activity-footer">
        {complaints.length === 0
          ? "No complaints to display"
          : `Showing latest ${complaints.length} complaints`}
      </div>
    </div>
  );
}

export default RecentComplaints;
