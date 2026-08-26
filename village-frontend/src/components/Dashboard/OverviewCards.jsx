import { FiHome, FiUsers, FiAlertCircle, FiMap } from "react-icons/fi";

import "./OverviewCards.css";

function OverviewCards({ overview }) {
  const cards = [
    {
      title: "Households",
      value: overview.totalHouseholds,
      icon: <FiHome />,
      color: "#22C55E",
      bg: "#EAFBF1",
    },
    {
      title: "Members",
      value: overview.totalMembers,
      icon: <FiUsers />,
      color: "#3B82F6",
      bg: "#EEF5FF",
    },
    {
      title: "Complaints",
      value: overview.totalComplaints,
      icon: <FiAlertCircle />,
      color: "#F59E0B",
      bg: "#FFF7E8",
    },
    {
      title: "Wards",
      value: overview.totalWards,
      icon: <FiMap />,
      color: "#8B5CF6",
      bg: "#F3ECFF",
    },
  ];

  return (
    <div className="overview-grid">
      {cards.map((card) => (
        <div
          className="overview-card"
          key={card.title}
          style={{
            "--card-color": card.color,
            "--card-bg": card.bg,
          }}
        >
          <div className="overview-icon">{card.icon}</div>

          <div className="overview-content">
            <h2>{card.value}</h2>
            <span className="overview-title">{card.title}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default OverviewCards;
