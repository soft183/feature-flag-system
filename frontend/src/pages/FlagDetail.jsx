import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import MetricsChart from "../MetricsChart";

function FlagDetail() {
  const { flagKey } = useParams();

  const [flag, setFlag] = useState(null);
  const [userId, setUserId] = useState("");
  const [targetingRules, setTargetingRules] = useState([]);

  const [ruleType, setRuleType] = useState("user");
  const [groupName, setGroupName] = useState("");
  const [rolloutPercentage, setRolloutPercentage] = useState(0);
  const loadTargetingRules = () => {
  fetch(`http://127.0.0.1:8000/flags/targeting/${flagKey}`)
    .then((response) => response.json())
    .then((data) => {
      console.log("Targeting API Response:", data);

      if (Array.isArray(data)) {
        setTargetingRules(data);
      } else {
        setTargetingRules([]);
      }
    })
    .catch((error) => {
      console.error(error);
      setTargetingRules([]);
    });
};
  useEffect(() => {
    fetch(`http://127.0.0.1:8000/flags/${flagKey}`)
      .then((response) => response.json())
      .then((data) => {

      
        setFlag(data);
        setRolloutPercentage(data.rollout_percentage || 0);
      })

      .catch((error) => console.error(error));
    loadTargetingRules();
  }, [flagKey]);
  const addTargetingRule = () => {

  // User validation
  if (ruleType === "user") {

    if (userId.trim() === "") {
      alert("Please enter User ID");
      return;
    }

    const exists = targetingRules.some(
      (rule) =>
        rule.rule_type === "user" &&
        rule.rule_value === userId
    );

    if (exists) {
      alert("User already exists");
      return;
    }
  }

  // Group validation
  if (ruleType === "group") {

    if (groupName === "") {
      alert("Please select a group");
      return;
    }

    const exists = targetingRules.some(
      (rule) =>
        rule.rule_type === "group" &&
        rule.rule_value === groupName
    );

    if (exists) {
      alert("Group already exists");
      return;
    }
  }

  fetch("http://127.0.0.1:8000/flags/targeting", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      flag_key: flag.flag_key,
      user_id: ruleType === "user" ? userId : null,
      group_name: ruleType === "group" ? groupName : null,
    }),
  })
    .then((response) => response.json())
    .then(() => {
      alert("Targeting Rule Added Successfully");
      setUserId("");
      setGroupName("");
      loadTargetingRules();
    })
    .catch(console.error);
    };
  



  if (!flag) {
    return (
      
        
        <div
          style={{
          
            padding: "50px",
            textAlign: "center",
          }}
        >
          <h2>Loading...</h2>
        </div>
      
    );
  }

  return (
   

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
            fontSize: "42px",
            fontWeight: "700",
            marginBottom: "30px",
          }}
        >
          🚩 Feature Flag Details
        </h1>

        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "18px",
            boxShadow: "0 8px 25px rgba(0,0,0,.08)",
            marginBottom: "25px",
          }}
        >
          <h2
  style={{
    marginBottom: "25px",
    color: "#1e293b",
  }}
>
  📋 Flag Information
</h2>

<div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(6, 1fr)",
    gap: "20px",
    borderTop: "1px solid #e5e7eb",
    paddingTop: "25px",
  }}
>

  <div>
    <p style={{ color: "#6b7280", fontSize: "13px", marginBottom: "8px" }}>
      Flag Key
    </p>

    <b>{flag.flag_key}</b>
  </div>

  <div>
    <p style={{ color: "#6b7280", fontSize: "13px", marginBottom: "8px" }}>
      Name
    </p>

    <b>{flag.name}</b>
  </div>

  <div>
    <p style={{ color: "#6b7280", fontSize: "13px", marginBottom: "8px" }}>
      Type
    </p>

    <span
      style={{
        background: "#dbeafe",
        color: "#2563eb",
        padding: "6px 14px",
        borderRadius: "20px",
        fontWeight: "600",
      }}
    >
      {flag.flag_type.charAt(0).toUpperCase() + flag.flag_type.slice(1)}
    </span>
  </div>

  <div>
    <p style={{ color: "#6b7280", fontSize: "13px", marginBottom: "8px" }}>
      Default Value
    </p>

    <span
      style={{
        background: "#fef3c7",
        color: "#b45309",
        padding: "6px 14px",
        borderRadius: "20px",
        fontWeight: "600",
      }}
    >
      {String(flag.default_value).charAt(0).toUpperCase() +
        String(flag.default_value).slice(1)}
    </span>
  </div>

  <div>
    <p style={{ color: "#6b7280", fontSize: "13px", marginBottom: "8px" }}>
      Owner Team
    </p>

    <b>{flag.owner_team}</b>
  </div>

  <div>
    <p style={{ color: "#6b7280", fontSize: "13px", marginBottom: "8px" }}>
      Status
    </p>

    <span
      style={{
        background: flag.is_enabled ? "#dcfce7" : "#fee2e2",
        color: flag.is_enabled ? "#15803d" : "#dc2626",
        padding: "6px 14px",
        borderRadius: "20px",
        fontWeight: "600",
      }}
    >
      {flag.is_enabled ? "Enabled" : "Disabled"}
    </span>
  </div>

</div>
         </div>
        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "18px",
            boxShadow: "0 8px 25px rgba(0,0,0,.08)",
            marginBottom: "25px",
          }}
        >
         <h2
  style={{
    marginBottom: "20px",
    color: "#1e293b",
  }}
>
  📝 Description
</h2>

<div
  style={{
    borderTop: "1px solid #e5e7eb",
    paddingTop: "20px",
  }}
>
  <p
    style={{
      color: "#475569",
      fontSize: "16px",
      lineHeight: "28px",
      margin: 0,
    }}
  >
    {flag.description || "No Description Available"}
  </p>
</div>

</div>

<div
  style={{
    background: "white",
    padding: "30px",
    borderRadius: "18px",
    boxShadow: "0 8px 25px rgba(0,0,0,.08)",
    marginBottom: "25px",
  }}
>


  <h2
    style={{
      marginBottom: "20px",
      color: "#1e293b",
    }}
  >
    📊 Percentage Rollout
  </h2>

  <input
    type="range"
    min="0"
    max="100"
    value={rolloutPercentage}
    onChange={(e) => {
      setRolloutPercentage(Number(e.target.value));
    }}
    style={{
      width: "100%",
      cursor: "pointer",
    }}
  />

  <p
    style={{
      marginTop: "15px",
      fontSize: "16px",
      fontWeight: "600",
      color: "#2563eb",
    }}
  >
    Enabled for {rolloutPercentage}% of users
  </p>
  <button
    onClick={() => {
      fetch(`http://127.0.0.1:8000/flags/${flag.flag_key}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          rollout_percentage: rolloutPercentage,
        }),
      })
         .then(() => {
           alert("Rollout Percentage Updated Successfully");
         })
          .catch(console.error);
    }}
  style={{
    marginTop: "15px",
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
  }}
>
  💾 Save Rollout
</button>
</div>


        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "18px",
            boxShadow: "0 8px 25px rgba(0,0,0,.08)",
          }}
        >
          <h2
  style={{
    marginBottom: "25px",
    color: "#1e293b",
  }}
>
  🎯 Targeting Rules
</h2>
<div
  style={{
    display: "flex",
    gap: "15px",
    marginBottom: "25px",
  }}
  >
  <select
    value={ruleType}
    onChange={(e) => setRuleType(e.target.value)}
    style={{
      padding: "14px",
      border: "1px solid #d1d5db",
      borderRadius: "10px",
      fontSize: "15px",
  }}
>
  <option value="user">User</option>
  <option value="group">Group</option>
</select>

  
    {ruleType === "user" ? (
  <input
    type="text"
    placeholder="Enter User ID"
    value={userId}
    onChange={(e) => setUserId(e.target.value)}
    style={{
      flex: 1,
      padding: "14px",
      border: "1px solid #d1d5db",
      borderRadius: "10px",
      fontSize: "15px",
      outline: "none",
    }}
  />
) : (
  <select
    value={groupName}
    onChange={(e) => setGroupName(e.target.value)}
    style={{
      flex: 1,
      padding: "14px",
      border: "1px solid #d1d5db",
      borderRadius: "10px",
      fontSize: "15px",
    }}
  >
    <option value="">Select Group</option>
    <option value="beta_users">beta_users</option>
    <option value="premium_plan">premium_plan</option>
    <option value="internal_team">internal_team</option>
  </select>
)}

  <button
    onClick={addTargetingRule}
    style={{
      background: "#2563eb",
      color: "white",
      border: "none",
      padding: "0 28px",
      borderRadius: "10px",
      cursor: "pointer",
      fontWeight: "600",
      fontSize: "15px",
    }}
  >
    {ruleType === "user" ? "+ Add User" : "+ Add Group"}
  </button>
</div>
         <div style={{ marginTop: "20px" }}>
          {targetingRules.length === 0 ? (
  <div
    style={{
      padding: "30px",
      textAlign: "center",
      color: "#64748b",
      border: "1px dashed #cbd5e1",
      borderRadius: "10px",
    }}
  >
    No Targeting Rules Added
  </div>
) : (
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
        <th style={{ padding: "14px" }}>Target</th>
        <th>Type</th>
        <th>Action</th>
      </tr>
    </thead>

    <tbody>
      {targetingRules.map((rule) => (
        <tr
          key={rule.id}
          style={{
            borderBottom: "1px solid #e5e7eb",
          }}
        >
          <td style={{ padding: "16px" }}>
            {rule.rule_value}
          </td>

          <td style={{ textTransform: "capitalize" }}>
            {rule.rule_type}
          </td>
<td>
  <button
    onClick={() => {
      fetch(`http://127.0.0.1:8000/flags/targeting/${rule.id}`, {
        method: "DELETE",
      })
        .then(() => loadTargetingRules())
        .catch(console.error);
    }}
    style={{
      background: "#ef4444",
      color: "white",
      border: "none",
      padding: "8px 16px",
      borderRadius: "8px",
      cursor: "pointer",
    }}
  >
    Delete
  </button>
</td>
        </tr>
      ))}
    </tbody>
  </table>
)}
  
      
      
       
</div> 
        </div>
        <MetricsChart />
        
      </div>
    
  );
}

export default FlagDetail;


          