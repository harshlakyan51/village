import HouseholdStatus from "./HouseholdStatus";
import ComplaintStatus from "./ComplaintStatus";
import "./StatusSection.css";

function StatusSection({ households, complaints }) {
  return (
    <div className="status-grid">
      <HouseholdStatus households={households} />
      <ComplaintStatus complaints={complaints} />
    </div>
  );
}

export default StatusSection;
