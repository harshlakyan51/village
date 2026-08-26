import "./ActivitySection.css";

import RecentMembers from "./RecentMembers";
import RecentHouseholds from "./RecentHouseholds";
import RecentComplaints from "./RecentComplaints";

function ActivitySection({
  recentMembers,
  recentHouseholds,
  recentComplaints,
}) {
  return (
    <div className="activity-grid">
      <RecentMembers members={recentMembers} />

      <RecentHouseholds households={recentHouseholds} />

      <RecentComplaints complaints={recentComplaints} />
    </div>
  );
}

export default ActivitySection;
