import { useEffect, useState } from "react";

function EnvironmentPage() {
  const [environments, setEnvironments] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/environments/")
      .then((response) => response.json())
      .then((data) => setEnvironments(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1>🌍 Environment Management</h1>
      <button
  onClick={() => setShowForm(!showForm)}
  style={{
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "12px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "20px",
    marginBottom: "20px",
    fontWeight: "600",
  }}
>
  + Add Environment
</button>
{showForm && (
  <div
    style={{
      background: "white",
      padding: "20px",
      borderRadius: "10px",
      marginBottom: "20px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    }}
  >
    <h3>Add Environment</h3>

    <input
      type="text"
      placeholder="Environment Name"
      value={name}
      onChange={(e) => setName(e.target.value)}
      style={{
        width: "100%",
        padding: "10px",
        marginBottom: "10px",
      }}
    />

    <input
      type="text"
      placeholder="Description"
      value={description}
      onChange={(e) => setDescription(e.target.value)}
      style={{
        width: "100%",
        padding: "10px",
        marginBottom: "10px",
      }}
    />

    <button
  onClick={() => {
    fetch(
  editingId
    ? `http://127.0.0.1:8000/environments/${editingId}`
    : "http://127.0.0.1:8000/environments/",
{
  method: editingId ? "PUT" : "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    name: name,
    description: description,
  }),
})
  .then((response) => {
    if (!response.ok) {
      return response.json().then((error) => {
        throw new Error(error.detail);
      });
    }
    return response.json();
  })
  .then(() => {
    alert(
  editingId
    ? "Environment Updated Successfully"
    : "Environment Added Successfully"
);

    setName("");
    setDescription("");
    setShowForm(false);
    setEditingId(null);

    return fetch("http://127.0.0.1:8000/environments/");
  })
  .then((response) => response.json())
  .then((data) => setEnvironments(data))
  .catch((error) => {
    alert(error.message);
  });
  }}
  style={{
    background: "#16a34a",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
  }}
>
  Save
</button>
  </div>
)}

      <table
  style={{
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "25px",
  }}
>
  <thead>
    <tr style={{ background: "#2563eb", color: "white" }}>
      <th style={{ padding: "12px" }}>ID</th>
      <th>Name</th>
      <th>Description</th>
      <th>Actions</th>
    </tr>
  </thead>

  <tbody>
    {environments.map((environment) => (
      <tr
        key={environment.id}
        style={{
          borderBottom: "1px solid #e5e7eb",
          textAlign: "center",
        }}
      >
        <td style={{ padding: "12px" }}>{environment.id}</td>
        <td>{environment.name}</td>
        <td>{environment.description}</td>
        
           <td>
  <button
  onClick={() => {
    setEditingId(environment.id);
    setName(environment.name);
    setDescription(environment.description);
    setShowForm(true);
  }}
  style={{
    background: "#f59e0b",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    marginRight: "10px",
  }}
>
  Edit
</button>

  <button
    onClick={() => {
      fetch(`http://127.0.0.1:8000/environments/${environment.id}`, {
        method: "DELETE",
      })
        .then((response) => response.json())
        .then(() => {
          alert("Environment Deleted Successfully");

          return fetch("http://127.0.0.1:8000/environments/");
        })
        .then((response) => response.json())
        .then((data) => setEnvironments(data))
        .catch(console.error);
    }}
    style={{
      background: "#dc2626",
      color: "white",
      border: "none",
      padding: "8px 14px",
      borderRadius: "6px",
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
    </div>
  );
}

export default EnvironmentPage;