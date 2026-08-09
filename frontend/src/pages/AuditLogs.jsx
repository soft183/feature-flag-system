import { useEffect, useState } from "react";

function AuditLogs() {
  const [logs, setLogs] = useState([]);
  const [environments, setEnvironments] = useState([]);
  const [selectedEnvironment, setSelectedEnvironment] = useState("");
  const [search, setSearch] = useState("");
  const [selectedAction, setSelectedAction] = useState("");

  const loadLogs = () => {
    fetch("http://127.0.0.1:8000/audit-logs/")
      .then((response) => response.json())
      .then((data) => setLogs(data))
      .catch((error) => console.error(error));
  };

  useEffect(() => {
    loadLogs();

    fetch("http://127.0.0.1:8000/environments/")
      .then((response) => response.json())
      .then((data) => setEnvironments(data))
      .catch((error) => console.error(error));
  }, []);

  const filteredLogs = logs.filter((log) => {
    const matchesUser =
      search === "" ||
      (log.actor || "").toLowerCase().includes(search.toLowerCase());

    const matchesAction =
      selectedAction === "" ||
      log.action === selectedAction;

    const matchesEnvironment =
      selectedEnvironment === "" ||
      String(log.environment) === String(selectedEnvironment);

    return (
      matchesUser &&
      matchesAction &&
      matchesEnvironment
    );
  });

  const viewDiff = (log) => {
    alert(
      `Audit Diff\n\n${log.diff || "No diff available"}`
    );
  };

  return (
    <div
      style={{
        marginLeft: "260px",
        padding: "35px",
        background: "#f8fafc",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "25px",
        }}
      >
        <h1
          style={{
            color: "#1e293b",
            margin: 0,
          }}
        >
          📜 Audit Logs
        </h1>

        <button
          className="btn btn-primary"
          onClick={loadLogs}
        >
          Refresh
        </button>
      </div>

      <div className="row mt-3 mb-3">
        {/* Search */}
        <div className="col-md-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search by User"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Action Filter */}
        <div className="col-md-3">
          <select
            className="form-select"
            value={selectedAction}
            onChange={(e) => setSelectedAction(e.target.value)}
          >
            <option value="">All Actions</option>
            <option value="CREATE">CREATE</option>
            <option value="UPDATE">UPDATE</option>
            <option value="DELETE">DELETE</option>
          </select>
        </div>

        {/* Environment Filter */}
        <div className="col-md-3">
          <select
            className="form-select"
            value={selectedEnvironment}
            onChange={(e) =>
              setSelectedEnvironment(e.target.value)
            }
          >
            <option value="">All Environments</option>

            {environments.map((environment) => (
              <option
                key={environment.id}
                value={environment.id}
              >
                {environment.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Audit Logs Table */}
      <div className="table-responsive mt-4">
        <table className="table table-bordered table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>Timestamp</th>
              <th>Actor</th>
              <th>Flag</th>
              <th>Action</th>
              <th>Details</th>
              <th>View Diff</th>
            </tr>
          </thead>

          <tbody>
            {filteredLogs.length === 0 ? (
              <tr>
                <td
                  colSpan="6"
                  style={{
                    textAlign: "center",
                    padding: "25px",
                  }}
                >
                  No audit logs found.
                </td>
              </tr>
            ) : (
              filteredLogs.map((log) => (
                <tr key={log.id}>
                  <td>
                    {log.created_at
                      ? new Date(log.created_at).toLocaleString()
                      : "N/A"}
                  </td>

                  <td>
                    {log.actor || "N/A"}
                  </td>

                  <td>
                    {log.flag_key || "N/A"}
                  </td>

                  <td>
                    {log.action || "N/A"}
                  </td>

                  <td>
                    {log.details || "N/A"}
                  </td>

                  <td>
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => viewDiff(log)}
                    >
                      View Diff
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AuditLogs;