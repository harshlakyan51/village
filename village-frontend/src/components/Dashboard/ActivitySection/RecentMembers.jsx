import "./RecentMembers.css";

function RecentMembers({ members }) {
  return (
    <div className="activity-card">
      <div className="activity-card-header">
        <h3>Recent Members</h3>
      </div>

      <div className="activity-list">
        {members.map((member) => (
          <div className="activity-item" key={member._id}>
            <div className="member-avatar">
              {member.name.charAt(0).toUpperCase()}
            </div>

            <div className="activity-content">
              <h4>{member.name}</h4>

              <p>
                {member.ward?.name || "No Ward"}
                {" • "}
                {member.householdId?.houseNumber || "Unassigned"}
              </p>
            </div>

            <span className="activity-date">
              {new Date(member.createdAt).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>
        ))}
      </div>

      <div className="activity-footer">
        Showing latest {members.length} members
      </div>
    </div>
  );
}

export default RecentMembers;
