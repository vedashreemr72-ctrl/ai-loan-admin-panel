import StatCard from "../components/StatCard";
import DataTable from "../components/DataTable";
import AIInsights from "../components/AIInsights";
function Dashboard() {
  return (
    <div>
      <h1
        style={{
          fontSize: "28px",
          fontWeight: "bold",
          marginBottom: "25px",
        }}
      >
        Dashboard Overview
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          justifyContent: "space-between",
          gap: "20px",
        }}
      >
        <StatCard title="Users" value={0} />
        <StatCard title="Borrowers" value={0} />
        <StatCard title="Lenders" value={0} />
        <StatCard title="Applications" value={0} />
        <StatCard title="AI Matches" value={0} />
      </div>

      <div style={{ marginTop: "40px" }}>
    <DataTable
        title="Recent Applications"
        columns={[
            "Borrower",
            "Amount",
            "Trust Score",
            "Status",
        ]}
        emptyMessage="No loan applications found."
    />
</div>
<div style={{ marginTop: "30px" }}>
    <AIInsights />
</div>
    </div>
  );
}

export default Dashboard;