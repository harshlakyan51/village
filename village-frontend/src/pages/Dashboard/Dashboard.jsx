import { useEffect, useState } from "react";
import { getDashboard } from "../../services/dashboard";
import OverviewCards from "../../components/Dashboard/OverviewCards";

import StatusSection from "../../components/Dashboard/StatusSection/StatusSection";
import ActivitySection from "../../components/Dashboard/ActivitySection/ActivitySection";
// import { getToken } from "../../utilis/storage";

// console.log("TOKEN:", getToken());

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await getDashboard();

      console.log("Dashboard Data:", response);

      setDashboard(response.data);
    } catch (error) {
      console.error("Dashboard Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2>Loading Dashboard...</h2>;
  }

  if (!dashboard) {
    return <h2>Unable to load dashboard.</h2>;
  }

  return (
    <div>
      <OverviewCards overview={dashboard.overview} />
      <div className="dashboard-section">
        <StatusSection
          households={dashboard.households}
          complaints={dashboard.complaints}
        />
      </div>
      <div className="dashboard-section">
        <ActivitySection
          recentMembers={dashboard.recentActivity.recentMembers}
          recentHouseholds={dashboard.recentActivity.recentHouseholds}
          recentComplaints={dashboard.recentActivity.recentComplaints}
        />
      </div>
    </div>
  );
}

export default Dashboard;
