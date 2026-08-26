import { FiClock, FiRefreshCw, FiCheckCircle, FiXCircle } from "react-icons/fi";

import "./ComplaintStatus.css";

function ComplaintStatus({ complaints }) {
  return (
    <div className="status-card">
      <h3>Complaint Status</h3>

      <div className="status-items">
        <div className="status-item">
          <div className="status-icon yellow">
            <FiClock />
          </div>

          <div>
            <h2>{complaints.pendingComplaints}</h2>
            <p>Pending</p>
          </div>
        </div>

        {/* <div className="divider" /> */}

        <div className="status-item">
          <div className="status-icon blue">
            <FiRefreshCw />
          </div>

          <div>
            <h2>{complaints.inProgressComplaints}</h2>
            <p>In Progress</p>
          </div>
        </div>

        {/* <div className="divider" /> */}

        <div className="status-item">
          <div className="status-icon green">
            <FiCheckCircle />
          </div>

          <div>
            <h2>{complaints.resolvedComplaints}</h2>
            <p>Resolved</p>
          </div>
        </div>

        {/* <div className="divider" /> */}

        <div className="status-item">
          <div className="status-icon red">
            <FiXCircle />
          </div>

          <div>
            <h2>{complaints.rejectedComplaints}</h2>
            <p>Rejected</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ComplaintStatus;
