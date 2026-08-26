import "./DashboardHeader.css";
import { FiCalendar } from "react-icons/fi";

function Header() {
  const today = new Date();

  const formattedDate = today.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <header className="header">
      <div className="header-left">
        <h1>Dashboard</h1>

        <p>Welcome back, Admin!</p>
      </div>

      <div className="header-right">
        <div className="date-card">
          <FiCalendar className="calendar-icon" />

          <span>{formattedDate}</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
