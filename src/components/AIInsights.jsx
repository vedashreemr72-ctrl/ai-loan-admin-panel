import { FaRobot, FaCheckCircle } from "react-icons/fa";

function AIInsights() {
  return (
    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "15px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginBottom: "20px",
        }}
      >
        <FaRobot size={28} color="#7c3aed" />
        <h2 style={{ margin: 0 }}>AI Insights</h2>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <Insight text="Trust Score Model Ready" />
        <Insight text="Matching Engine Ready" />
        <Insight text="Waiting for Borrower Applications" />
        <Insight text="Waiting for Lender Registrations" />
      </div>
    </div>
  );
}

function Insight({ text }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <FaCheckCircle color="#16a34a" />
      <span>{text}</span>
    </div>
  );
}

export default AIInsights;