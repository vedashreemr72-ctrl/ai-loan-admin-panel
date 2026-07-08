import { NavLink } from "react-router-dom";

import {
  FaTachometerAlt,
  FaUsers,
  FaUserTie,
  FaUniversity,
  FaFileAlt,
  FaRobot,
  FaChartBar,
  FaCog,
} from "react-icons/fa";

function Sidebar() {
  const menuItems = [
    { icon: <FaTachometerAlt />, name: "Dashboard", path: "/" },
    { icon: <FaUsers />, name: "Users", path: "/users" },
    { icon: <FaUserTie />, name: "Borrowers", path: "/borrowers" },
    { icon: <FaUniversity />, name: "Lenders", path: "/lenders" },
    { icon: <FaFileAlt />, name: "Applications", path: "/applications" },
    { icon: <FaRobot />, name: "AI Matches", path: "/aimatches" },
    { icon: <FaChartBar />, name: "Reports", path: "/reports" },
    // Remove this until you create Settings page
    // { icon: <FaCog />, name: "Settings", path: "/settings" },
  ];

  return (
    <div
      style={{
        width: "260px",
        background: "#0f172a",
        color: "white",
        display: "flex",
        flexDirection: "column",
        padding: "25px",
      }}
    >
      {/* Logo */}
      <div style={{ marginBottom: "40px" }}>
        <h2
          style={{
            fontSize: "26px",
            margin: 0,
            color: "#60a5fa",
          }}
        >
          💰 AI Loan
        </h2>

        <p
          style={{
            color: "#94a3b8",
            fontSize: "14px",
            marginTop: "5px",
          }}
        >
          Admin Panel
        </p>
      </div>

      {/* Menu */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            style={({ isActive }) => ({
              display: "flex",
              alignItems: "center",
              gap: "15px",
              padding: "15px",
              color: "#e2e8f0",
              textDecoration: "none",
              borderRadius: "10px",
              background: isActive ? "#2563eb" : "transparent",
              transition: "0.3s",
            })}
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}
      </div>

      {/* Bottom */}
      
    </div>
  );
}

export default Sidebar;