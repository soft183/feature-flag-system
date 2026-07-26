import { useState } from "react";

function CreateFlagForm({ onFlagCreated }) {
  const [formData, setFormData] = useState({
    flag_key: "",
    name: "",
    flag_type: "boolean",
    environment_id: 2,
    default_value: "true",
    description: "",
    owner_team: "",
    is_enabled: false,
  });

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async () => {
    if (
      !formData.flag_key.trim() ||
      !formData.name.trim() ||
      !formData.owner_team.trim()
    ){
      alert("Flag Key, Flag Name and Owner Team are required.");
    return;
    }
    try {
      const response = await fetch("http://127.0.0.1:8000/flags/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        alert("✅ Feature Flag Created Successfully");

        if (onFlagCreated) onFlagCreated();

        setFormData({
          flag_key: "",
          name: "",
          flag_type: "boolean",
          environment_id: 2,
          default_value: "false",
          description: "",
          owner_team: "",
          is_enabled: false,
        });
      } else {
        if (Array.isArray(data.detail)) {
  alert(data.detail.map((err) => err.msg).join("\n"));
} else {
  alert(data.detail);
}
      }
    } catch (err) {
      alert("Backend Connection Failed");
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "13px 15px",
    border: "1px solid #cbd5e1",
    borderRadius: "10px",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box",
  };

  return (
    <div>
      <h2
        style={{
          marginBottom: "30px",
          color: "#1e293b",
        }}
      >
        🚀 Create Feature Flag
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2,1fr)",
          gap: "25px",
        }}
      >
        <div>
          <label style={{ fontWeight: "600" }}>Flag Key</label>

          <input
            style={inputStyle}
            name="flag_key"
            value={formData.flag_key}
            onChange={handleChange}
            placeholder="login_v3"
          />
        </div>

        <div>
          <label style={{ fontWeight: "600" }}>Flag Name</label>

          <input
            style={inputStyle}
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Login Version 3"
          />
        </div>
        <div>
          <label style={{ fontWeight: "600" }}>Flag Type</label>
          <select
            style={inputStyle}
            name="flag_type"
            value={formData.flag_type}
            onChange={handleChange}
          >
            <option value="boolean">Boolean</option>
            <option value="string">String</option>
            <option value="number">Number</option>
          </select>
        </div>

        <div>
          <label style={{ fontWeight: "600" }}>Owner Team</label>

          <input
            style={inputStyle}
            name="owner_team"
            value={formData.owner_team}
            onChange={handleChange}
            placeholder="Frontend Team"
          />
        </div>
        <div>
          <label style={{ fontWeight: "600" }}>Environment</label>
          
          <select
            style={inputStyle}
            name="environment_id"
            value={formData.environment_id}
            onChange={handleChange}
          >
             
             <option value={2}>Staging</option>
             <option value={4}>Testing</option>
          </select>
        </div>

        <div>
          <label style={{ fontWeight: "600" }}>Default Value</label>

          <select
            style={inputStyle}
            name="default_value"
            value={formData.default_value}
            onChange={handleChange}
          >
            <option value="false">False</option>
            <option value="true">True</option>
          </select>
        </div>

        <div style={{ gridColumn: "1 / 3" }}>
          <label style={{ fontWeight: "600" }}>Description</label>

          <textarea
            rows={4}
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe your feature..."
            style={{
              ...inputStyle,
              resize: "none",
            }}
          />
        </div>
      </div>

      <div
        style={{
          marginTop: "25px",
          paddingTop: "20px",
          borderTop: "1px solid #e5e7eb",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontWeight: "600",
          }}
        >
          <input
            type="checkbox"
            name="is_enabled"
            checked={formData.is_enabled}
            onChange={handleChange}
          />

          Enable Feature
        </label>

        <button
          onClick={handleSubmit}
          style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "14px 30px",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "15px",
          }}
        >
          + Create Flag
        </button>
      </div>
    </div>
  );
}

export default CreateFlagForm;