import DataTable from "../components/DataTable";

function AIMatches() {
  return (
    <div>
      <h1
        style={{
          fontSize: "28px",
          fontWeight: "bold",
          marginBottom: "20px",
        }}
      >
        AI Match Recommendations
      </h1>

      <DataTable
        title="AI Generated Matches"
        columns={[
          "Borrower",
          "Lender",
          "Match %",
          "Trust Score",
          "Risk Level",
          "Status",
        ]}
        emptyMessage="No AI matches generated yet."
      />
    </div>
  );
}

export default AIMatches;