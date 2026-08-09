import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

function Analytics() {
  const [flags, setFlags] = useState([]);
  const [environments, setEnvironments] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/flags/")
      .then((response) => response.json())
      .then((data) => {
        if (data.cached) {
          setFlags(data.flags || []);
        } else {
          setFlags(data || []);
        }
      })
      .catch((error) => console.error(error));

    fetch("http://127.0.0.1:8000/environments/")
      .then((response) => response.json())
      .then((data) => setEnvironments(data || []))
      .catch((error) => console.error(error));

    fetch("http://127.0.0.1:8000/audit-logs/")
      .then((response) => response.json())
      .then((data) => setAuditLogs(data || []))
      .catch((error) => console.error(error));
  }, []);

  const totalFlags = flags.length;

  const enabledFlags = flags.filter(
    (flag) => flag.is_enabled
  ).length;

  const disabledFlags = flags.filter(
    (flag) => !flag.is_enabled
  ).length;

  const totalEnvironments = environments.length;

  const totalAuditLogs = auditLogs.length;

  return (
    <>
      <Sidebar />

      <div
        style={{
          marginLeft: "260px",
          padding: "35px",
          background: "#0f172a",
          minHeight: "100vh",
          color: "white",
        }}
      >
      <h1
        style={{
          fontSize: "34px",
          marginBottom: "8px",
        }}
      >
        📊 Analytics
      </h1>

      <p
        style={{
          color: "#cbd5e1",
          marginBottom: "35px",
        }}
      >
        Monitor feature flag usage and system activity.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(220px,1fr))",
          gap: "25px",
        }}
      >
        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "18px",
            border: "1px solid #334155",
          }}
        >
          <h3 style={{ color: "#cbd5e1" }}>
            🚩 Total Flags
          </h3>

          <h1 style={{ color: "#2563eb" }}>
            {totalFlags}
          </h1>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "18px",
            border: "1px solid #334155",
          }}
        >
          <h3 style={{ color: "#cbd5e1" }}>
            🟢 Enabled Flags
          </h3>

          <h1 style={{ color: "#16a34a" }}>
            {enabledFlags}
          </h1>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "18px",
            border: "1px solid #334155",
          }}
        >
          <h3 style={{ color: "#cbd5e1" }}>
            🔴 Disabled Flags
          </h3>

          <h1 style={{ color: "#dc2626" }}>
            {disabledFlags}
          </h1>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "18px",
            border: "1px solid #334155",
          }}
        >
          <h3 style={{ color: "#cbd5e1" }}>
            🌍 Environments
          </h3>

          <h1 style={{ color: "#7c3aed" }}>
            {totalEnvironments}
          </h1>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "18px",
            border: "1px solid #334155",
          }}
        >
          <h3 style={{ color: "#cbd5e1" }}>
            📜 Audit Logs
          </h3>

          <h1 style={{ color: "#f59e0b" }}>
            {totalAuditLogs}
          </h1>
        </div>
      </div>

      <div
        style={{
          marginTop: "35px",
          background: "#1e293b",
          padding: "30px",
          borderRadius: "18px",
          border: "1px solid #334155",
        }}
      >
        <h2>📈 Feature Flag Status</h2>

        <div
          style={{
            marginTop: "25px",
            background: "#0f172a",
            borderRadius: "12px",
            padding: "20px",
          }}
        >
          <p style={{ color: "#cbd5e1" }}>
            Enabled Flags: {enabledFlags}
          </p>

          <div
            style={{
              height: "18px",
              background: "#334155",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width:
                  totalFlags > 0
                    ? `${(enabledFlags / totalFlags) * 100}%`
                    : "0%",
                background: "#16a34a",
                borderRadius: "10px",
              }}
            />
          </div>

          <p
            style={{
              color: "#cbd5e1",
              marginTop: "20px",
            }}
          >
            Disabled Flags: {disabledFlags}
          </p>

          <div
            style={{
              height: "18px",
              background: "#334155",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width:
                  totalFlags > 0
                    ? `${(disabledFlags / totalFlags) * 100}%`
                    : "0%",
                background: "#dc2626",
                borderRadius: "10px",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  </>
  );
}

export default Analytics;