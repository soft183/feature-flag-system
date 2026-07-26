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
      <div className="container mt-4">
      <h1>Evaluation Test Panel</h1>

        <div className="card shadow-sm p-4" style={{ maxWidth: "600px" }}> 
        <label>Flag Key</label>

        <input
          className="form-control"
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
          className="form-select"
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
          className="form-control"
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
          className="form-control"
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
          className="btn btn-primary"
          onClick={evaluateFlag}
          
          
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