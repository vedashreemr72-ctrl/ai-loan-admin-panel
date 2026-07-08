import {
  FaBell,
  FaSearch,
  FaUserCircle,
  FaCog,
} from "react-icons/fa";

function Navbar() {
  return (
    <div
      style={{
        background: "white",
        padding: "18px 35px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
      }}
    >
      {/* Left Side */}

      <div>
        <h2
          style={{
            margin: 0,
            color: "#1e293b",
            fontSize: "30px",
          }}
        >
          Admin Dashboard
        </h2>

        
      </div>

      {/* Right Side */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "25px",
        }}
      >
        {/* Search */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            background: "#f1f5f9",
            padding: "10px 15px",
            borderRadius: "10px",
            width: "250px",
          }}
        >
          <FaSearch color="gray" />

          <input
            type="text"
            placeholder="Search..."
            style={{
              border: "none",
              outline: "none",
              background: "transparent",
              marginLeft: "10px",
              width: "100%",
              fontSize: "15px",
            }}
          />
        </div>

        {/* Notification */}

        <div
          style={{
            position: "relative",
            cursor: "pointer",
          }}
        >
          <FaBell size={22} />

          <span
            style={{
              position: "absolute",
              top: "-8px",
              right: "-10px",
              background: "#ef4444",
              color: "white",
              borderRadius: "50%",
              width: "18px",
              height: "18px",
              fontSize: "11px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            0
          </span>
        </div>

        {/* Settings */}

        <FaCog
          size={20}
          color="#64748b"
          style={{ cursor: "pointer" }}
        />

        {/* Profile */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <FaUserCircle size={40} color="#2563eb" />

          <div>
            <h4
              style={{
                margin: 0,
              }}
            >
              Admin
            </h4>

            <p
              style={{
                margin: 0,
                color: "gray",
                fontSize: "13px",
              }}
            >
              System Administrator
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;