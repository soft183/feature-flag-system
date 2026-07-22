import { useState } from "react";
import { isFeatureEnabled } from "../services/featureFlagSDK";

function EvaluationPage() {
  const [flagKey, setFlagKey] = useState("");
  const [environment, setEnvironment] = useState("development");
  const [userId, setUserId] = useState("");
  const [groups, setGroups] = useState("");
  const [result, setResult] = useState(null);

  const evaluateFlag = async () => {
    try {
      const groupsArray = groups
        ? groups.split(",").map((g) => g.trim())
        : [];
      const data = await isFeatureEnabled(
        flagKey,
        environment,
        userId,
        groupsArray
    );
    setResult(data);

      
    } catch (error) {
      console.error(error);
      alert("Evaluation Failed");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Evaluation Test Panel</h1>

      <div
        style={{
          background: "#ffffff",
          padding: "25px",
          borderRadius: "10px",
          width: "500px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <label>Flag Key</label>

        <input
          type="text"
          value={flagKey}
          onChange={(e) => setFlagKey(e.target.value)}
          placeholder="payment_v2"
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "8px",
            marginBottom: "15px",
          }}
        />

        <label>Environment</label>

        <select
          value={environment}
          onChange={(e) => setEnvironment(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "8px",
            marginBottom: "15px",
          }}
        >
          <option>development</option>
          <option>testing</option>
          <option>staging</option>
          <option>production</option>
        </select>

        <label>User ID</label>

        <input
          type="text"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          placeholder="user_101"
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "8px",
            marginBottom: "15px",
          }}
        />

        <label>Groups</label>

        <input
          type="text"
          value={groups}
          onChange={(e) => setGroups(e.target.value)}
          placeholder="premium"
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "8px",
            marginBottom: "20px",
          }}
        />

        <button
          onClick={evaluateFlag}
          style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Evaluate
        </button>
      </div>

      {result && (
        <div
          style={{
            marginTop: "30px",
            background: "#f8fafc",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default EvaluationPage;