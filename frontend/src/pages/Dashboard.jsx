import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import Sidebar from "../components/Sidebar";

function Dashboard() {
  const { t } = useTranslation();
  
  const [flags, setFlags] = useState([]);
  const [cacheStatus, setCacheStatus] = useState("Live");
  const [environments, setEnvironments] = useState([]);
  const [cleanupSuggestions, setCleanupSuggestions] = useState([]);

  useEffect(() => {
    
    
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
      })
       .catch((error) => console.error(error));

    fetch("http://127.0.0.1:8000/environments/")
      .then((response) => response.json())
      .then((data) => setEnvironments(data))
      .catch((error) => console.error(error));
    fetch("http://127.0.0.1:8000/cleanup/suggestions")
      .then((response) => response.json())
      .then((data) => setCleanupSuggestions(data))
      .catch((error) => console.error(error));

  }, []);

  const totalFlags = flags.length;
  const enabledFlags = flags.filter((flag) => flag.is_enabled).length;
  const disabledFlags = flags.filter((flag) => !flag.is_enabled).length;
  const totalEnvironments = environments.length;

  const cardStyle = {
  background: "#1e293b",
  padding: "25px",
  borderRadius: "18px",
  boxShadow: "0 10px 25px rgba(0,0,0,.30)",
  transition: "all .3s ease",
  cursor: "pointer",
  border: "1px solid #334155",
};
const markReviewed = async (flagKey) => {
  try {
    await fetch("http://127.0.0.1:8000/cleanup/review", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        flag_key: flagKey,
        reviewed_by: "admin",
      }),
    });

    alert("Flag marked as reviewed!");

    setCleanupSuggestions(
      cleanupSuggestions.filter(
        (flag) => flag.flag_key !== flagKey
      )
    );
  } catch (error) {
    console.error(error);
  }
};

  return (
    <>
      <Sidebar />

      <div
        style={{
          marginLeft: "280px",
          padding: "35px",
          background: "#0f172a",
          minHeight: "100vh",
        }}
      >
        <h1
          style={{
            fontSize: "34px",
            marginBottom: "8px",
            color: "white",
          }}
        >
          👋 {t("welcome")}
        </h1>

        <p
          style={{
            color: "#cbd5e1",
            marginBottom: "35px",
          }}
        >
          {t("manage")}
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: "25px",
          }}
        >
          <div style={cardStyle}>
            <h3 style={{ color: "#cbd5e1" }}>🚩 {t("totalFlags")}</h3>

            <h1
              style={{
                color: "#2563eb",
                marginTop: "15px",
              }}
            >
              {totalFlags}
            </h1>
          </div>

          <div style={cardStyle}>
            <h3 style={{ color: "#cbd5e1" }}>
              🟢 {t("enabledFlags")}
            </h3>

            <h1
              style={{
                color: "#16a34a",
                marginTop: "15px",
              }}
            >
              {enabledFlags}
            </h1>
          </div>

          <div style={cardStyle}>
            <h3 style={{ color: "#cbd5e1" }}>
              🔴 {t("disabledFlags")}
            </h3>

            <h1
              style={{
                color: "#dc2626",
                marginTop: "15px",
              }}
            >
              {disabledFlags}
            </h1>
          </div>

          <div style={cardStyle}>
            <h3 style={{ color: "#cbd5e1" }}>
              ⚡ {t("cacheStatus")}
            </h3>
            <h1
              style={{
                color: cacheStatus === "Cached" ? "#16a34a" : "#2563eb",
                marginTop: "15px",
              }}
            >
              {cacheStatus}
            </h1>
          </div>
          <div style={cardStyle}>
            <h3 style={{ color: "#cbd5e1" }}>
              🌍 {t("totalEnvironments")}
            </h3>

            <h1
              style={{
                color: "#7c3aed",
                marginTop: "15px",
              }}
            >
              {totalEnvironments}
             </h1>
          </div>
          </div>

        <div
          style={{
            marginTop: "35px",
            background: "#1e293b",
            borderRadius: "18px",
            padding: "30px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.4)",
          }}
        >
          <h2
            style={{
              marginBottom: "15px",
              color: "white",
            }}
          >
            📈 {t("projectOverview")}
          </h2>

          <p
            style={{
              color: "#cbd5e1",
              lineHeight: "30px",
            }}
          >
            This dashboard helps teams manage Feature Flags,
            monitor enabled and disabled features, evaluate
            environments, and prepare for future targeting
            rules in Milestone 2.
          </p>
        </div>
        <div
  style={{
    marginTop: "30px",
    background: "#1e293b",
    borderRadius: "18px",
    padding: "30px",
    boxShadow: "0 10px 25px rgba(0,0,0,.08)",
  }}
>
  <h2 style={{ marginBottom: "20px", color: "white" }}>
    🧹 {t("cleanupSuggestions")}
  </h2>

  {cleanupSuggestions.length === 0 ? (
    <p>{t("noSuggestions")}</p>
  ) : (
    cleanupSuggestions.map((flag, index) => (
      <div
        key={index}
        style={{
          background: "#0f172a",
          border: "1px solid #334155",
          borderRadius: "12px",
          padding: "15px",
          marginBottom: "15px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <strong style={{ color: "white" }}>
            {flag.name}
          </strong>
          <br />
          
          <span style={{ color: "#cbd5e1" }}>
            {flag.status}
          </span>

          <br />
          <small style={{ color: "#94a3b8" }}>
            {flag.days} days ago
          </small>
        </div>

        <button
          onClick={() => markReviewed(flag.flag_key)}
          style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "10px 18px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          {t("reviewed")}
        </button>
      </div>
    ))
  )}
</div>

      </div>
    </>
  );
}

export default Dashboard;