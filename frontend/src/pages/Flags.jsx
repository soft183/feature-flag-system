import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CreateFlagForm from "../components/CreateFlagForm";

function Flags() {
  const [flags, setFlags] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [cacheStatus, setCacheStatus] = useState("Live");

  // Environment states
  const [selectedEnvironment, setSelectedEnvironment] = useState("");
  const [environments, setEnvironments] = useState([]);

  const loadFlags = () => {
    setLoading(true);

    fetch("http://127.0.0.1:8000/flags/")
      .then((response) => response.json())
      .then((data) => {
        if (data.cached) {
          setCacheStatus("Cached");
          setFlags(data.flags);
        } else {
          setCacheStatus("Live");
          setFlags(data);
        }

        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  };

  // Load flags and environments
  useEffect(() => {
    loadFlags();

    fetch("http://127.0.0.1:8000/environments/")
      .then((response) => response.json())
      .then((data) => {
        setEnvironments(data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  return (
    <>
      <div
        style={{
          padding: "35px 50px",
          background: "#f5f7fb",
          minHeight: "calc(100vh - 75px)",
          boxSizing: "border-box",
        }}
      >
        <h1
          style={{
            color: "#1e293b",
            marginBottom: "5px",
          }}
        >
          🚩 Feature Flags
        </h1>

        <p
          style={{
            color: "#64748b",
            marginBottom: "30px",
          }}
        >
          Create, manage and monitor your feature flags.
        </p>

        {/* Create Flag */}
        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "18px",
            boxShadow: "0 8px 25px rgba(0,0,0,.08)",
            marginBottom: "30px",
          }}
        >
          <CreateFlagForm onFlagCreated={loadFlags} />
        </div>

        {/* Available Flags */}
        <div
          style={{
            background: "white",
            borderRadius: "18px",
            padding: "25px",
            boxShadow: "0 8px 25px rgba(0,0,0,.08)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
              gap: "15px",
              flexWrap: "wrap",
            }}
          >
            <h2
              style={{
                margin: 0,
                color: "#1e293b",
              }}
            >
              Available Flags
            </h2>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                flexWrap: "wrap",
              }}
            >
              {/* Cache Status */}
              <span
                style={{
                  background:
                    cacheStatus === "Cached" ? "#dcfce7" : "#dbeafe",
                  color:
                    cacheStatus === "Cached" ? "#15803d" : "#1d4ed8",
                  padding: "6px 12px",
                  borderRadius: "20px",
                  fontSize: "13px",
                  fontWeight: "600",
                }}
              >
                {cacheStatus === "Cached" ? "⚡ Cached" : "🌐 Live"}
              </span>

              {/* Environment Switcher */}
              <select
                value={selectedEnvironment}
                onChange={(e) =>
                  setSelectedEnvironment(e.target.value)
                }
                style={{
                  padding: "12px 16px",
                  borderRadius: "10px",
                  border: "1px solid #d1d5db",
                  fontSize: "15px",
                  outline: "none",
                  background: "white",
                  cursor: "pointer",
                }}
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

              {/* Search */}
              <input
                type="text"
                placeholder="Search by Key, Name or Owner..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  padding: "12px 16px",
                  borderRadius: "10px",
                  border: "1px solid #d1d5db",
                  width: "280px",
                  fontSize: "15px",
                  outline: "none",
                }}
              />
            </div>
          </div>

          {/* Flags Table */}
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
            }}
          >
            <thead>
              <tr
                style={{
                  background: "#2563eb",
                  color: "white",
                }}
              >
                <th style={{ padding: "15px" }}>Flag Key</th>
                <th>Name</th>
                <th>Owner Team</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan="5"
                    style={{
                      textAlign: "center",
                      padding: "30px",
                      fontSize: "18px",
                      fontWeight: "bold",
                    }}
                  >
                    ⏳ Loading Feature Flags...
                  </td>
                </tr>
              ) : (
                flags
                  .filter((flag) => {
                    const matchesSearch =
                      flag.flag_key
                        .toLowerCase()
                        .includes(search.toLowerCase()) ||
                      flag.name
                        .toLowerCase()
                        .includes(search.toLowerCase()) ||
                      flag.owner_team
                        .toLowerCase()
                        .includes(search.toLowerCase());

                    const matchesEnvironment =
                      selectedEnvironment === "" ||
                      String(flag.environment_id) ===
                        String(selectedEnvironment);

                    return matchesSearch && matchesEnvironment;
                  })
                  .map((flag) => (
                    <tr
                      key={flag.id}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "#f8fafc";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "white";
                      }}
                      style={{
                        borderBottom: "1px solid #e5e7eb",
                        transition: "all 0.25s ease",
                      }}
                    >
                      <td style={{ padding: "18px" }}>
                        <Link
                          to={`/flags/${flag.flag_key}`}
                          style={{
                            color: "#2563eb",
                            textDecoration: "none",
                            fontWeight: "600",
                          }}
                        >
                          {flag.flag_key}
                        </Link>
                      </td>

                      <td>{flag.name}</td>

                      <td>{flag.owner_team}</td>

                      <td>
                        <span
                          style={{
                            background: flag.is_enabled
                              ? "#dcfce7"
                              : "#fee2e2",
                            color: flag.is_enabled
                              ? "#15803d"
                              : "#dc2626",
                            padding: "8px 14px",
                            borderRadius: "30px",
                            fontWeight: "600",
                            fontSize: "14px",
                          }}
                        >
                          {flag.is_enabled
                            ? "🟢 Enabled"
                            : "🔴 Disabled"}
                        </span>
                      </td>

                      <td>
                        {/* View */}
                        <Link
                          to={`/flags/${flag.flag_key}`}
                          style={{
                            background: "#2563eb",
                            color: "white",
                            padding: "8px 12px",
                            borderRadius: "8px",
                            textDecoration: "none",
                            marginRight: "8px",
                            fontSize: "14px",
                          }}
                        >
                          View
                        </Link>

                        {/* Edit */}
                        <Link
                          to={`/flags/edit/${flag.flag_key}`}
                          style={{
                            background: "#f59e0b",
                            color: "white",
                            padding: "8px 12px",
                            borderRadius: "8px",
                            textDecoration: "none",
                            marginRight: "8px",
                            fontSize: "14px",
                          }}
                        >
                          Edit
                        </Link>

                        {/* Delete */}
                        <button
                          onClick={async () => {
                            const confirmDelete = window.confirm(
                              "Are you sure you want to delete this feature flag?"
                            );

                            if (!confirmDelete) return;

                            try {
                              const response = await fetch(
                                `http://127.0.0.1:8000/flags/${flag.flag_key}`,
                                {
                                  method: "DELETE",
                                }
                              );

                              if (response.ok) {
                                alert(
                                  "Feature Flag Deleted Successfully"
                                );
                                loadFlags();
                              } else {
                                alert("Delete Failed");
                              }
                            } catch (error) {
                              console.error(error);
                              alert("Backend Error");
                            }
                          }}
                          style={{
                            background: "#ef4444",
                            color: "white",
                            border: "none",
                            padding: "8px 12px",
                            borderRadius: "8px",
                            cursor: "pointer",
                            fontSize: "14px",
                          }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default Flags;