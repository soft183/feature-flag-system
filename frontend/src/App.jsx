import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Flags from "./pages/Flags";

import AuditLogs from "./pages/AuditLogs";
import FlagDetail from "./pages/FlagDetail";
import EditFlag from "./pages/EditFlag";
import EnvironmentPage from "./pages/EnvironmentPage";
import FeatureAssignmentPage from "./pages/FeatureAssignmentPage";
import EvaluationPage from "./pages/EvaluationPage";

function App() {
  return (
  <>
    <Navbar />

    <Routes>
      <Route path="/" element={<Dashboard />} />

      <Route path="/flags" element={<Flags />} />

      <Route
        path="/flags/:flagKey"
        element={<FlagDetail />}
      />

      <Route
        path="/flags/edit/:flagKey"
        element={<EditFlag />}
      />

      <Route
        path="/environments"
        element={<EnvironmentPage />}
      />
      <Route
         path="/feature-assignments"
         element={<FeatureAssignmentPage />}
      />
      <Route
        path="/evaluation"
        element={<EvaluationPage />}
      />

      <Route
        path="/auditlogs"
        element={<AuditLogs />}
      />
    </Routes>
  </>
);
}

export default App;