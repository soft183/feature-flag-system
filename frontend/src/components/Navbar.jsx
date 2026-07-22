import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const linkStyle = (path) => ({
    textDecoration: "none",
    color: location.pathname === path ? "#2563eb" : "#1e293b",
    fontWeight: location.pathname === path ? "700" : "500",
    fontSize: "17px",
    paddingBottom: "8px",
    borderBottom:
      location.pathname === path
        ? "3px solid #2563eb"
        : "3px solid transparent",
  });

  return (
    <div
      style={{
        height: "75px",
        background: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 40px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "50px",
        }}
      >
        <h2
          style={{
            margin: 0,
            color: "#1e293b",
          }}
        >
          🚩 Feature Flag
        </h2>

        <Link to="/" style={linkStyle("/")}>
          Dashboard
        </Link>

        <Link to="/flags" style={linkStyle("/flags")}>
          Feature Flags
        </Link>

        <Link
          to="/environments"
          style={linkStyle("/environments")}
        >
          Environments
        </Link>
        <Link
          to="/feature-assignments"
          style={linkStyle("/feature-assignments")}
        >
          Feature Assignments
        </Link>
        <Link
        to="/evaluation"
        style={linkStyle("/evaluation")}
      >
        Evaluation
      </Link>

        <Link
          to="/auditlogs"
          style={linkStyle("/auditlogs")}
        >
          Audit Logs
        </Link>
      </div>

      <div
        style={{
          fontWeight: "600",
          color: "#475569",
        }}
      >
        👤 Admin
      </div>
    </div>
  );
}

export default Navbar;