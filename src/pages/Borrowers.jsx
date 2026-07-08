import DataTable from "../components/DataTable";

function Borrowers() {
  return (
    <div>
      <h1
        style={{
          fontSize: "28px",
          fontWeight: "bold",
          marginBottom: "20px",
        }}
      >
        Borrowers
      </h1>

      <DataTable
        title="Borrower Applications"
        columns={[
          "Borrower Name",
          "Loan Amount",
          "Purpose",
          "Trust Score",
          "Status",
        ]}
        emptyMessage="No borrower applications found."
      />
    </div>
  );
}

export default Borrowers;