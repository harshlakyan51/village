import Sidebar from "../Sidebar/Sidebar";
import "./DashboardLayout.css";

const DashboardLayout = ({ children }) => {
    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="dashboard-content">
                {children}
            </main>
        </div>
    );
};

export default DashboardLayout;