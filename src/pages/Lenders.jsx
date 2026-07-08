import DataTable from "../components/DataTable";

function Lenders() {
  return (
    <div>
      <h1
        style={{
          fontSize: "28px",
          fontWeight: "bold",
          marginBottom: "20px",
        }}
      >
        Lenders
      </h1>

      <DataTable
        title="Registered Lenders"
        columns={[
          "Lender Name",
          "Maximum Amount",
          "Interest Rate",
          "Location",
          "Status",
        ]}
        emptyMessage="No lenders registered yet."
      />
    </div>
  );
}

export default Lenders;