import { FiHome } from "react-icons/fi";
import "./RecentHouseholds.css";

function RecentHouseholds({ households }) {
  return (
    <div className="activity-card">
      <div className="activity-card-header">
        <h3>Recent Households</h3>
      </div>

      <div className="activity-list">
        {households.map((household) => (
          <div className="activity-item" key={household._id}>
            <div className="house-avatar">
              <FiHome />
            </div>

            <div className="activity-content">
              <h4>{household.houseNumber}</h4>

              <p>
                {household.address}
                {household.ward?.name && `, ${household.ward.name}`}
              </p>

              <small>
                Head : {household.headMemberId?.name || "Not Assigned"}
              </small>
            </div>

            <span className="activity-date">
              {new Date(household.createdAt).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>
        ))}
      </div>

      <div className="activity-footer">
        Showing latest {households.length} households
      </div>
    </div>
  );
}

export default RecentHouseholds;
