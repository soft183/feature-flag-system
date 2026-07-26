import { useEffect, useState } from "react";

function FeatureAssignmentPage() {

    const [assignments, setAssignments] = useState([]);
    const [flags, setFlags] = useState([]);
    const [environments, setEnvironments] = useState([]);
    const [flagId, setFlagId] = useState("");
    const [environmentId, setEnvironmentId] = useState("");
    const [enabled, setEnabled] = useState(false);
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {

        fetch("http://127.0.0.1:8000/feature-assignments/")
            .then((response) => response.json())
            .then((data) => setAssignments(data));

        fetch("http://127.0.0.1:8000/flags/")
            .then((response) => response.json())
            .then((data) => setFlags(data));

        fetch("http://127.0.0.1:8000/environments/")
            .then((response) => response.json())
            .then((data) => setEnvironments(data));

    }, []);

    const handleSubmit = () => {

    const url = editingId
        ? `http://127.0.0.1:8000/feature-assignments/${editingId}`
        : "http://127.0.0.1:8000/feature-assignments/";

    const method = editingId ? "PUT" : "POST";

    fetch(url, {
        method: method,
        headers: {
            "Content-Type": "application/json",
        },
        
        body: JSON.stringify({
            flag_id: Number(flagId),
            environment_id: Number(environmentId),
            enabled: enabled,
        }),
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error("Operation Failed");
            }
            return response.json();
        })
        .then(() => {

            alert(editingId ? "Feature Assignment Updated Successfully" : "Feature Assignment Added Successfully");

            fetch("http://127.0.0.1:8000/feature-assignments/")
                .then((response) => response.json())
                .then((data) => setAssignments(data));

            setFlagId("");
            setEnvironmentId("");
            setEnabled(false);
            setEditingId(null);

        })
        .catch((error) => {
            alert(error.message);
        });

};
const handleDelete = (id) => {

    if (!window.confirm("Are you sure you want to delete this assignment?")) {
        return;
    }

    fetch(`http://127.0.0.1:8000/feature-assignments/${id}`, {
        method: "DELETE",
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error("Delete Failed");
            }

            alert("Feature Assignment Deleted Successfully");

            return fetch("http://127.0.0.1:8000/feature-assignments/");
        })
        .then((response) => response.json())
        .then((data) => {
            setAssignments(data);
        })
        .catch((error) => {
            alert(error.message);
        });

};
    return (

        <div className="container mt-4">
            <h2>Feature Assignment Management</h2>

            <div className="card shadow-sm mb-4">
                <div className="card-body">
            

                <h3>Add Feature Assignment</h3>

                <label>Feature Flag</label>
                <br />
                <select
                    className="form-select"
                    value={flagId}
                    onChange={(e) => setFlagId(e.target.value)}
                >
                    <option value="">Select Feature Flag</option>

                    {flags.map((flag) => (
                        <option key={flag.id} value={flag.id}>
                            {flag.name}
                        </option>
                    ))}
                </select>

                <br /><br />

                <label>Environment</label>

                <br />

                <select
                    className="form-select"
                    value={environmentId}
                    onChange={(e) => setEnvironmentId(e.target.value)}
                >
                    <option value="">Select Environment</option>

                    {environments.map((environment) => (
                        <option key={environment.id} value={environment.id}>
                            {environment.name}
                        </option>
                    ))}
                </select>

                <br /><br />

                <label>
                    <input
                        type="checkbox"
                        checked={enabled}
                        onChange={(e) => setEnabled(e.target.checked)}
                    />
                    Enabled
                </label>

                <br /><br />

                <button
                    className="btn btn-primary"
                    onClick={handleSubmit}
                >
                    {editingId ? "Update Assignment" : "Add Assignment"}
                </button>

            </div>
            </div>

            <div className="table-responsive">
                <table className="table table-bordered table-striped table-hover align-middle">
                  

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Feature Flag</th>
                        <th>Environment</th>
                        <th>Enabled</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {assignments.map((assignment) => (
                        <tr key={assignment.id}>
                            <td>{assignment.id}</td>
                            <td>
                                {flags.find((flag) => flag.id === assignment.flag_id)?.name}
                            </td>

                            <td>
                                {environments.find(
                                    (environment) => environment.id === assignment.environment_id
                                )?.name}
                            </td>
                            <td>{assignment.enabled ? "Yes" : "No"}</td>
                            <td>
                                <button
                                    
                                    className="btn btn-warning btn-sm me-2"
                                    onClick={() => {
                                        setEditingId(assignment.id);
                                        setFlagId(assignment.flag_id);
                                        setEnvironmentId(assignment.environment_id);
                                        setEnabled(assignment.enabled);
                                    }}
                                >
                                    Edit
                                </button>
                                {" "}
                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => handleDelete(assignment.id)}
                                >
                                    Delete
                                </button>
                            
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
        </div>
    );
}

export default FeatureAssignmentPage;