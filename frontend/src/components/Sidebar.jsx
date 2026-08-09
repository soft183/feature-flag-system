import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Sidebar() {
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const changeLanguage = (e) => {
    i18n.changeLanguage(e.target.value);
  };
  const navigate = useNavigate();

const handleLogout = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("user");

  alert("Logged out successfully");

  navigate("/login");
};

  const menuStyle = (path) => ({
    color: "white",
    textDecoration: "none",
    padding: "14px 18px",
    borderRadius: "12px",
    background:
      location.pathname === path ? "rgba(255,255,255,0.15)" : "transparent",
    transition: "0.3s",
    fontWeight: location.pathname === path ? "600" : "400",
  });

  return (
    <div
      style={{
        width: "260px",
        height: "100vh",
        background: "linear-gradient(180deg,#0f172a,#1e3a8a)",
        color: "white",
        position: "fixed",
        left: 0,
        top: 0,
        padding: "30px 20px",
        boxSizing: "border-box",
        boxShadow: "4px 0 20px rgba(0,0,0,0.15)",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "40px",
          fontSize: "24px",
          fontWeight: "700",
        }}
      >
        🚩 Feature Flag
      </h2>
      <div
        style={{
          marginBottom: "25px",
          textAlign: "center",
        }}
      >
        <select
          onChange={changeLanguage}
          defaultValue="en"
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            border: "none",
            background: "#334155",
            color: "white",
          }}
        >
          <option value="en">🇺🇸 English</option>
          <option value="te">🇮🇳 Telugu</option>
        </select>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        <Link to="/dashboard" style={menuStyle("/dashboard")}>
          🏠 {t("dashboard")}
        </Link>

        <Link to="/flags" style={menuStyle("/flags")}>
          🚩 {t("featureFlags")}
        </Link>

        <Link to="/environments" style={menuStyle("/environments")}>
          🌍 {t("environments")}
        </Link>
        <Link to="/analytics" style={menuStyle("/analytics")}>
           📊 Analytics
        </Link>

        <Link to="/auditlogs" style={menuStyle("/auditlogs")}>
          📜 {t("auditLogs")}
        </Link>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: "25px",
          left: "20px",
          right: "20px",
          padding: "15px",
          borderRadius: "12px",
          background: "rgba(255,255,255,0.08)",
          textAlign: "center",
          fontSize: "14px",
        }}
      >
        <button
  onClick={handleLogout}
  style={{
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    background: "#dc2626",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
  }}
>
  🚪 Logout
</button>
        <div style={{ fontWeight: "600" }}>Milestone 1</div>
        <div style={{ color: "#bfdbfe" }}>Completed ✅</div>
      </div>
    </div>
  );
}

export default Sidebar;