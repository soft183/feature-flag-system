import { useEffect, useState } from "react";

function AuditLogs() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/audit-logs/")
      .then((response) => response.json())
      .then((data) => setLogs(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>📜 Audit Logs</h1>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "20px",
        }}
      >
        <thead>
          <tr style={{ background: "#1976d2", color: "white" }}>
            <th style={{ padding: "10px" }}>ID</th>
            <th>Action</th>
            <th>User</th>
            <th>Details</th>
          </tr>
        </thead>

        <tbody>
          {logs.map((log) => (
            <tr key={log.id}>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {log.id}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {log.action}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {log.user}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {log.details}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AuditLogs;