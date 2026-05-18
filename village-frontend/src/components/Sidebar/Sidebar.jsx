import { Link, useNavigate } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <aside className="sidebar">

            <h1 className="sidebar-title">
                Village Admin
            </h1>

            <nav className="sidebar-links">

                <Link to="/dashboard" className="sidebar-link">
                    Dashboard
                </Link>

                <Link to="/households" className="sidebar-link">
                    Households
                </Link>

                <Link to="/members" className="sidebar-link">
                    Members
                </Link>

                <Link to="/complaints" className="sidebar-link">
                    Complaints
                </Link>

            </nav>

            <button
                className="logout-btn"
                onClick={handleLogout}
            >
                Logout
            </button>

        </aside>
    );
};

export default Sidebar;