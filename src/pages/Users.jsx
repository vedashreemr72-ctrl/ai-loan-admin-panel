import DataTable from "../components/DataTable";

function Users() {
  return (
    <div>
      <h1
        style={{
          fontSize: "28px",
          fontWeight: "bold",
          marginBottom: "20px",
        }}
      >
        Users Management
      </h1>

      <DataTable
        title="Registered Users"
        columns={[
          "Name",
          "Email",
          "Role",
          "Status",
        ]}
        emptyMessage="No users registered yet."
      />
    </div>
  );
}

export default Users;