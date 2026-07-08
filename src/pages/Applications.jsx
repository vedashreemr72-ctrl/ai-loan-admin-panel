import DataTable from "../components/DataTable";

function Applications() {
  return (
    <div>
      <h1
        style={{
          fontSize: "28px",
          fontWeight: "bold",
          marginBottom: "20px",
        }}
      >
        Loan Applications
      </h1>

      <DataTable
        title="Submitted Applications"
        columns={[
          "Application ID",
          "Borrower",
          "Loan Amount",
          "Trust Score",
          "Status",
          "Date",
        ]}
        emptyMessage="No loan applications submitted yet."
      />
    </div>
  );
}

export default Applications;