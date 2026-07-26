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
    <div className="container mt-4">
      <h1>📜 Audit Logs</h1>

      <div className="table-responsive mt-4">
        <table className="table table-bordered table-striped table-hover">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Action</th>
            <th>User</th>
            <th>Details</th>
          </tr>
        </thead>

        <tbody>
          {logs.map((log) => (
            <tr key={log.id}>
              <td>{log.id}</td>
              <td>{log.action}</td>
              <td>{log.user}</td>
              <td>{log.details}</td>
            </tr> 
          ))}
        </tbody>
      </table>
    </div>
    </div>
  );
}

export default AuditLogs;