import { useEffect, useState } from "react";
import Sidebar from "../../components/Common/Sidebar/Sidebar";
import {
  FiHome,
  FiUsers,
  FiAlertCircle,
  FiMap,
  FiCheckCircle,
  FiClock,
  FiXCircle,
  FiActivity,
} from "react-icons/fi";

import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import {
  getDashboardAnalytics,
  getHouseholdAnalytics,
  getMemberAnalytics,
  getComplaintAnalytics,
  getWardAnalytics,
} from "../../services/analytics";

import "./Analytics.css";

function Analytics() {
  const [dashboard, setDashboard] = useState({});
  const [households, setHouseholds] = useState({});
  const [members, setMembers] = useState({});
  const [complaints, setComplaints] = useState({});
  const [wards, setWards] = useState({});

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // FETCH ANALYTICS
  // =====================================================

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      setError("");

      const [
        dashboardResponse,
        householdResponse,
        memberResponse,
        complaintResponse,
        wardResponse,
      ] = await Promise.all([
        getDashboardAnalytics(),

        getHouseholdAnalytics(),

        getMemberAnalytics(),

        getComplaintAnalytics(),

        getWardAnalytics(),
      ]);

      console.log("DASHBOARD:", dashboardResponse);

      console.log("HOUSEHOLDS:", householdResponse);

      console.log("MEMBERS:", memberResponse);

      console.log("COMPLAINTS:", complaintResponse);

      console.log("WARDS:", wardResponse);

      setDashboard(dashboardResponse?.data || {});

      setHouseholds(householdResponse?.data || {});

      setMembers(memberResponse?.data || {});

      setComplaints(complaintResponse?.data || {});

      setWards(wardResponse?.data || {});
    } catch (err) {
      console.error("Analytics error:", err);

      setError(err.response?.data?.message || "Unable to load analytics.");
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // DASHBOARD VALUES
  // =====================================================

  const overview = dashboard?.overview || {};

  const dashboardHouseholds = dashboard?.households || {};

  const dashboardComplaints = dashboard?.complaints || {};

  const totalWards = overview.totalWards || 0;

  const totalHouseholds = overview.totalHouseholds || 0;

  const totalMembers = overview.totalMembers || 0;

  const totalComplaints = overview.totalComplaints || 0;

  // =====================================================
  // HOUSEHOLD VALUES
  // =====================================================

  const householdOverview = households?.overview || {};

  const activeHouseholds =
    householdOverview.activeHouseholds ??
    dashboardHouseholds.activeHouseholds ??
    0;

  const inactiveHouseholds =
    householdOverview.inactiveHouseholds ??
    dashboardHouseholds.inactiveHouseholds ??
    0;

  const migratedHouseholds =
    householdOverview.migratedHouseholds ??
    dashboardHouseholds.migratedHouseholds ??
    0;

  const averageFamilySize = householdOverview.averageFamilySize || 0;

  const householdsPerWard = households?.householdsPerWard || [];

  // =====================================================
  // MEMBER VALUES
  // =====================================================

  const memberOverview = members?.overview || {};

  const genderDistribution = members?.genderDistribution || {};

  const ageDistribution = members?.ageDistribution || {};

  const membersPerWard = members?.membersPerWard || [];

  const maleMembers = genderDistribution.maleMembers || 0;

  const femaleMembers = genderDistribution.femaleMembers || 0;

  const otherMembers = genderDistribution.otherMembers || 0;

  const children = ageDistribution.children || 0;

  const adults = ageDistribution.adults || 0;

  const seniorCitizens = ageDistribution.seniorCitizens || 0;

  // =====================================================
  // COMPLAINT VALUES
  // =====================================================

  const complaintOverview = complaints?.overview || {};

  const priorityDistribution = complaints?.priorityDistribution || {};

  const complaintsByCategory = complaints?.complaintsByCategory || [];

  const complaintsByWard = complaints?.complaintsByWard || [];

  const pendingComplaints =
    complaintOverview.pendingComplaints ??
    dashboardComplaints.pendingComplaints ??
    0;

  const inProgressComplaints =
    complaintOverview.inProgressComplaints ??
    dashboardComplaints.inProgressComplaints ??
    0;

  const resolvedComplaints =
    complaintOverview.resolvedComplaints ??
    dashboardComplaints.resolvedComplaints ??
    0;

  const rejectedComplaints =
    complaintOverview.rejectedComplaints ??
    dashboardComplaints.rejectedComplaints ??
    0;

  const lowPriority = priorityDistribution.lowPriority || 0;

  const mediumPriority = priorityDistribution.mediumPriority || 0;

  const highPriority = priorityDistribution.highPriority || 0;

  // =====================================================
  // WARD VALUES
  // =====================================================

  const wardAnalytics = wards?.wardAnalytics || [];

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="analytics-page">
        <div className="analytics-loading">
          <FiActivity />

          <h3>Loading Analytics</h3>

          <p>Preparing village insights...</p>
        </div>
      </div>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error) {
    return (
      <div className="analytics-layout">
        {/* SIDEBAR */}
        <aside className="analytics-sidebar">
          <Sidebar />
        </aside>

        {/* MAIN */}
        <main className="analytics-main">
          <div className="analytics-page">
            <div className="analytics-error">
              <FiAlertCircle />

              <h3>Unable to Load Analytics</h3>

              <p>{error}</p>

              <button onClick={fetchAnalytics}>Try Again</button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // =====================================================
  // HOUSEHOLD STATUS CHART
  // =====================================================

  const householdChart = {
    chart: {
      type: "pie",
      height: 290,
      backgroundColor: "transparent",
    },

    title: {
      text: null,
    },

    credits: {
      enabled: false,
    },

    accessibility: {
      enabled: false,
    },

    tooltip: {
      pointFormat: "<b>{point.y}</b> households",
    },

    plotOptions: {
      pie: {
        innerSize: "65%",

        dataLabels: {
          enabled: true,

          format: "{point.name}: {point.y}",
        },
      },
    },

    series: [
      {
        name: "Households",

        data: [
          {
            name: "Active",
            y: activeHouseholds,
          },

          {
            name: "Inactive",
            y: inactiveHouseholds,
          },

          {
            name: "Migrated",
            y: migratedHouseholds,
          },
        ],
      },
    ],
  };

  // =====================================================
  // MEMBER GENDER CHART
  // =====================================================

  const genderChart = {
    chart: {
      type: "column",
      height: 290,
      backgroundColor: "transparent",
    },

    title: {
      text: null,
    },

    credits: {
      enabled: false,
    },

    accessibility: {
      enabled: false,
    },

    xAxis: {
      categories: ["Male", "Female", "Other"],
    },

    yAxis: {
      min: 0,

      allowDecimals: false,

      title: {
        text: "Members",
      },
    },

    tooltip: {
      pointFormat: "<b>{point.y}</b> members",
    },

    legend: {
      enabled: false,
    },

    series: [
      {
        name: "Members",

        data: [maleMembers, femaleMembers, otherMembers],
      },
    ],
  };

  // =====================================================
  // AGE DISTRIBUTION CHART
  // =====================================================

  const ageChart = {
    chart: {
      type: "column",
      height: 290,
      backgroundColor: "transparent",
    },

    title: {
      text: null,
    },

    credits: {
      enabled: false,
    },

    accessibility: {
      enabled: false,
    },

    xAxis: {
      categories: ["Children", "Adults", "Senior Citizens"],
    },

    yAxis: {
      min: 0,

      allowDecimals: false,

      title: {
        text: "Members",
      },
    },

    tooltip: {
      pointFormat: "<b>{point.y}</b> members",
    },

    legend: {
      enabled: false,
    },

    series: [
      {
        name: "Members",

        data: [children, adults, seniorCitizens],
      },
    ],
  };

  // =====================================================
  // COMPLAINT STATUS CHART
  // =====================================================

  const complaintStatusChart = {
    chart: {
      type: "pie",
      height: 290,
      backgroundColor: "transparent",
    },

    title: {
      text: null,
    },

    credits: {
      enabled: false,
    },

    accessibility: {
      enabled: false,
    },

    tooltip: {
      pointFormat: "<b>{point.y}</b> complaints",
    },

    plotOptions: {
      pie: {
        innerSize: "65%",

        dataLabels: {
          enabled: true,

          format: "{point.name}: {point.y}",
        },
      },
    },

    series: [
      {
        name: "Complaints",

        data: [
          {
            name: "Pending",
            y: pendingComplaints,
          },

          {
            name: "In Progress",
            y: inProgressComplaints,
          },

          {
            name: "Resolved",
            y: resolvedComplaints,
          },

          {
            name: "Rejected",
            y: rejectedComplaints,
          },
        ],
      },
    ],
  };

  // =====================================================
  // COMPLAINT PRIORITY CHART
  // =====================================================

  const complaintPriorityChart = {
    chart: {
      type: "column",
      height: 290,
      backgroundColor: "transparent",
    },

    title: {
      text: null,
    },

    credits: {
      enabled: false,
    },

    accessibility: {
      enabled: false,
    },

    xAxis: {
      categories: ["Low", "Medium", "High"],
    },

    yAxis: {
      min: 0,

      allowDecimals: false,

      title: {
        text: "Complaints",
      },
    },

    tooltip: {
      pointFormat: "<b>{point.y}</b> complaints",
    },

    legend: {
      enabled: false,
    },

    series: [
      {
        name: "Complaints",

        data: [lowPriority, mediumPriority, highPriority],
      },
    ],
  };

  // =====================================================
  // CATEGORY CHART
  // =====================================================

  const categoryChart = {
    chart: {
      type: "bar",
      height: 300,
      backgroundColor: "transparent",
    },

    title: {
      text: null,
    },

    credits: {
      enabled: false,
    },

    accessibility: {
      enabled: false,
    },

    xAxis: {
      categories: complaintsByCategory.map((item) => item.category || "Other"),
    },

    yAxis: {
      min: 0,

      allowDecimals: false,

      title: {
        text: "Complaints",
      },
    },

    tooltip: {
      pointFormat: "<b>{point.y}</b> complaints",
    },

    legend: {
      enabled: false,
    },

    series: [
      {
        name: "Complaints",

        data: complaintsByCategory.map((item) => item.count || 0),
      },
    ],
  };

  // =====================================================
  // WARD POPULATION CHART
  // =====================================================

  const wardPopulationChart = {
    chart: {
      type: "column",
      height: 300,
      backgroundColor: "transparent",
    },

    title: {
      text: null,
    },

    credits: {
      enabled: false,
    },

    accessibility: {
      enabled: false,
    },

    xAxis: {
      categories: wardAnalytics.map((ward) => ward.wardName || "Ward"),
    },

    yAxis: {
      min: 0,

      allowDecimals: false,

      title: {
        text: "Population",
      },
    },

    tooltip: {
      pointFormat: "<b>{point.y}</b> members",
    },

    legend: {
      enabled: false,
    },

    series: [
      {
        name: "Population",

        data: wardAnalytics.map((ward) => ward.population || 0),
      },
    ],
  };

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div className="analytics-layout">
      {/* SIDEBAR */}
      <aside className="analytics-sidebar">
        <Sidebar />
      </aside>

      {/* MAIN */}
      <main className="analytics-main">
        <div className="analytics-page">
          {/* =========================================
          HEADER
      ========================================= */}

          <div className="analytics-header">
            <div>
              <h1>Analytics</h1>

              <p>View insights and trends across your village</p>
            </div>
          </div>

          {/* =========================================
          KPI CARDS
      ========================================= */}

          <div className="analytics-kpi-grid">
            <div className="analytics-kpi-card">
              <div className="analytics-kpi-icon households">
                <FiHome />
              </div>

              <div>
                <span>Total Households</span>

                <strong>{totalHouseholds}</strong>
              </div>
            </div>

            <div className="analytics-kpi-card">
              <div className="analytics-kpi-icon members">
                <FiUsers />
              </div>

              <div>
                <span>Total Members</span>

                <strong>{totalMembers}</strong>
              </div>
            </div>

            <div className="analytics-kpi-card">
              <div className="analytics-kpi-icon complaints">
                <FiAlertCircle />
              </div>

              <div>
                <span>Total Complaints</span>

                <strong>{totalComplaints}</strong>
              </div>
            </div>

            <div className="analytics-kpi-card">
              <div className="analytics-kpi-icon wards">
                <FiMap />
              </div>

              <div>
                <span>Total Wards</span>

                <strong>{totalWards}</strong>
              </div>
            </div>
          </div>

          {/* =========================================
          HOUSEHOLDS + MEMBERS
      ========================================= */}

          <div className="analytics-chart-grid">
            <div className="analytics-chart-card">
              <div className="analytics-card-header">
                <div>
                  <h2>Household Status</h2>

                  <p>Distribution of households by status</p>
                </div>
              </div>

              <HighchartsReact
                highcharts={Highcharts}
                options={householdChart}
              />
            </div>

            <div className="analytics-chart-card">
              <div className="analytics-card-header">
                <div>
                  <h2>Members by Gender</h2>

                  <p>Gender distribution across village members</p>
                </div>
              </div>

              <HighchartsReact highcharts={Highcharts} options={genderChart} />
            </div>
          </div>

          {/* =========================================
          AGE + COMPLAINT STATUS
      ========================================= */}

          <div className="analytics-chart-grid">
            <div className="analytics-chart-card">
              <div className="analytics-card-header">
                <div>
                  <h2>Member Age Groups</h2>

                  <p>Distribution of members by age group</p>
                </div>
              </div>

              <HighchartsReact highcharts={Highcharts} options={ageChart} />
            </div>

            <div className="analytics-chart-card">
              <div className="analytics-card-header">
                <div>
                  <h2>Complaint Status</h2>

                  <p>Current complaint resolution status</p>
                </div>
              </div>

              <HighchartsReact
                highcharts={Highcharts}
                options={complaintStatusChart}
              />
            </div>
          </div>

          {/* =========================================
          COMPLAINT PRIORITY + CATEGORY
      ========================================= */}

          <div className="analytics-chart-grid">
            <div className="analytics-chart-card">
              <div className="analytics-card-header">
                <div>
                  <h2>Complaint Priority</h2>

                  <p>Complaints by priority level</p>
                </div>
              </div>

              <HighchartsReact
                highcharts={Highcharts}
                options={complaintPriorityChart}
              />
            </div>

            <div className="analytics-chart-card">
              <div className="analytics-card-header">
                <div>
                  <h2>Complaints by Category</h2>

                  <p>Complaint distribution by category</p>
                </div>
              </div>

              {complaintsByCategory.length > 0 ? (
                <HighchartsReact
                  highcharts={Highcharts}
                  options={categoryChart}
                />
              ) : (
                <div className="analytics-empty">
                  No category data available.
                </div>
              )}
            </div>
          </div>

          {/* =========================================
          WARD POPULATION
      ========================================= */}

          <div className="analytics-chart-card analytics-full-card">
            <div className="analytics-card-header">
              <div>
                <h2>Ward Population</h2>

                <p>Member distribution across wards</p>
              </div>
            </div>

            {wardAnalytics.length > 0 ? (
              <HighchartsReact
                highcharts={Highcharts}
                options={wardPopulationChart}
              />
            ) : (
              <div className="analytics-empty">
                No ward analytics available.
              </div>
            )}
          </div>

          {/* =========================================
          WARD TABLE
      ========================================= */}

          <div className="analytics-chart-card analytics-full-card">
            <div className="analytics-card-header">
              <div>
                <h2>Ward Overview</h2>

                <p>Population, households and complaints by ward</p>
              </div>
            </div>

            {wardAnalytics.length > 0 ? (
              <div className="ward-table">
                <div className="ward-table-header">
                  <span>Ward</span>

                  <span>Population</span>

                  <span>Households</span>

                  <span>Complaints</span>

                  <span>Active</span>

                  <span>Inactive</span>
                </div>

                {wardAnalytics.map((ward, index) => (
                  <div className="ward-table-row" key={ward._id || index}>
                    <span>{ward.wardName || "—"}</span>

                    <span>{ward.population || 0}</span>

                    <span>{ward.households || 0}</span>

                    <span>{ward.complaints || 0}</span>

                    <span>{ward.activeHouseholds || 0}</span>

                    <span>{ward.inactiveHouseholds || 0}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="analytics-empty">
                No ward analytics available.
              </div>
            )}
          </div>

          {/* =========================================
          SUMMARY
      ========================================= */}

          <div className="analytics-summary-grid">
            <div className="analytics-summary-card">
              <div className="summary-icon resolved">
                <FiCheckCircle />
              </div>

              <div>
                <span>Resolved</span>

                <strong>{resolvedComplaints}</strong>
              </div>
            </div>

            <div className="analytics-summary-card">
              <div className="summary-icon pending">
                <FiClock />
              </div>

              <div>
                <span>Pending</span>

                <strong>{pendingComplaints}</strong>
              </div>
            </div>

            <div className="analytics-summary-card">
              <div className="summary-icon progress">
                <FiActivity />
              </div>

              <div>
                <span>In Progress</span>

                <strong>{inProgressComplaints}</strong>
              </div>
            </div>

            <div className="analytics-summary-card">
              <div className="summary-icon rejected">
                <FiXCircle />
              </div>

              <div>
                <span>Rejected</span>

                <strong>{rejectedComplaints}</strong>
              </div>
            </div>
          </div>

          {/* =========================================
          HOUSEHOLD INSIGHT
      ========================================= */}

          <div className="analytics-insight-grid">
            <div className="analytics-insight-card">
              <span>Average Family Size</span>

              <strong>{averageFamilySize}</strong>

              <p>Members per household</p>
            </div>

            <div className="analytics-insight-card">
              <span>Active Members</span>

              <strong>{memberOverview.activeMembers || 0}</strong>

              <p>Currently active village members</p>
            </div>

            <div className="analytics-insight-card">
              <span>Household Heads</span>

              <strong>{memberOverview.householdHeads || 0}</strong>

              <p>Registered household heads</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Analytics;
