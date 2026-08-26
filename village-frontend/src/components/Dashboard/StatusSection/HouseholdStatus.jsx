import { FiHome, FiPauseCircle, FiRepeat } from "react-icons/fi";

import "./HouseholdStatus.css";

function HouseholdStatus({ households }) {
  return (
    <div className="status-card">
      <h3>Household Status</h3>

      <div className="status-items">
        <div className="status-item">
          <div className="status-icon green">
            <FiHome />
          </div>

          <div>
            <h2>{households.activeHouseholds}</h2>
            <p>Active</p>
          </div>
        </div>

        <div className="status-item">
          <div className="status-icon yellow">
            <FiPauseCircle />
          </div>

          <div>
            <h2>{households.inactiveHouseholds}</h2>
            <p>Inactive</p>
          </div>
        </div>

        <div className="status-item">
          <div className="status-icon red">
            <FiRepeat />
          </div>

          <div>
            <h2>{households.migratedHouseholds}</h2>
            <p>Migrated</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HouseholdStatus;
