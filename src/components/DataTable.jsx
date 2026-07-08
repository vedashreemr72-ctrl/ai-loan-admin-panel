function DataTable({ title, columns, emptyMessage }) {
  return (
    <div
      style={{
        background: "white",
        marginTop: "30px",
        borderRadius: "10px",
        padding: "20px",
        boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h2
        style={{
          marginBottom: "20px",
        }}
      >
        {title}
      </h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column}
                style={{
                  textAlign: "left",
                  padding: "12px",
                  borderBottom: "1px solid #ddd",
                }}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          <tr>
            <td
              colSpan={columns.length}
              style={{
                textAlign: "center",
                padding: "35px",
                color: "gray",
              }}
            >
              {emptyMessage}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;