import { useNavigate } from "react-router-dom";
function LandingPage() {
    const navigate = useNavigate();
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#0f172a,#1e3a8a)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        padding: "40px",
      }}
    >
      <div
        style={{
          textAlign: "center",
          maxWidth: "700px",
        }}
      >
        <h1
          style={{
            fontSize: "52px",
            marginBottom: "20px",
          }}
        >
          🚩 Feature Flag Management System
        </h1>

        <p
          style={{
            fontSize: "20px",
            lineHeight: "35px",
            color: "#dbeafe",
          }}
        >
          Build, manage, evaluate and monitor feature flags
          with a modern dashboard for safe software releases.
        </p>

        <button
          onClick={() => navigate("/login")}
          style={{
            marginTop: "35px",
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "15px 35px",
            borderRadius: "10px",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}

export default LandingPage;