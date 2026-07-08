import {
  FaUsers,
  FaUserTie,
  FaUniversity,
  FaFileAlt,
  FaRobot,
} from "react-icons/fa";

function StatCard({ title, value }) {

  const icons = {
    Users: <FaUsers size={30} />,
    Borrowers: <FaUserTie size={30} />,
    Lenders: <FaUniversity size={30} />,
    Applications: <FaFileAlt size={30} />,
    "AI Matches": <FaRobot size={30} />,
  };

  const colors = {
    Users: "#2563eb",
    Borrowers: "#16a34a",
    Lenders: "#f59e0b",
    Applications: "#ef4444",
    "AI Matches": "#7c3aed",
  };

  return (
    <div
      style={{
        background: "white",
        borderRadius: "15px",
        padding: "20px",
        boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
        transition: "0.3s",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0px)";
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <p
            style={{
              color: "#64748b",
              margin: 0,
              fontSize: "15px",
            }}
          >
            {title}
          </p>

          <h1
            style={{
              margin: "10px 0 0",
              fontSize: "34px",
              color: "#0f172a",
            }}
          >
            {value}
          </h1>
        </div>

        <div
          style={{
            background: colors[title],
            color: "white",
            padding: "18px",
            borderRadius: "15px",
          }}
        >
          {icons[title]}
        </div>
      </div>
    </div>
  );
}

export default StatCard;