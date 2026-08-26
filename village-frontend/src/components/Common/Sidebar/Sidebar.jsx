import { NavLink, useNavigate } from "react-router-dom";

import {
  FiHome,
  FiBarChart2,
  FiUsers,
  FiUser,
  FiAlertCircle,
  FiMap,
  FiLogOut,
} from "react-icons/fi";

import { getRole, clearAuth } from "../../../utilis/storage";

import "./Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();
  const role = getRole();

  const adminMenu = [
    {
      title: "Dashboard",
      path: "/dashboard",
      icon: <FiHome />,
    },
    {
      title: "Analytics",
      path: "/analytics",
      icon: <FiBarChart2 />,
    },
    {
      title: "Households",
      path: "/households",
      icon: <FiHome />,
    },
    {
      title: "Members",
      path: "/members",
      icon: <FiUsers />,
    },
    {
      title: "Complaints",
      path: "/complaints",
      icon: <FiAlertCircle />,
    },
    {
      title: "Wards",
      path: "/wards",
      icon: <FiMap />,
    },
    {
      title: "Profile",
      path: "/profile",
      icon: <FiUser />,
    },
  ];

  const memberMenu = [
    {
      title: "Dashboard",
      path: "/dashboard",
      icon: <FiHome />,
    },
    {
      title: "Analytics",
      path: "/analytics",
      icon: <FiBarChart2 />,
    },
    {
      title: "My Household",
      path: "/my-household",
      icon: <FiHome />,
    },
    {
      title: "My Family",
      path: "/my-family",
      icon: <FiUsers />,
    },
    {
      title: "My Complaints",
      path: "/complaints",
      icon: <FiAlertCircle />,
    },
    {
      title: "Profile",
      path: "/profile",
      icon: <FiUser />,
    },
  ];

  const menu =
    role === "ADMIN" ? adminMenu : role === "MEMBER" ? memberMenu : [];

  const handleLogout = () => {
    clearAuth();
    navigate("/");
  };

  return (
    <aside className="sidebar">
      {/* LOGO */}
      <div>
        <h2 className="sidebar-logo">Village MS</h2>

        {/* NAVIGATION */}
        <nav className="sidebar-menu">
          {menu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              <span className="sidebar-icon">{item.icon}</span>

              <span>{item.title}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* LOGOUT */}
      <button className="logout-btn" onClick={handleLogout}>
        <FiLogOut />
        Logout
      </button>
    </aside>
  );
}

export default Sidebar;
