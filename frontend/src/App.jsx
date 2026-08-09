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
import Analytics from "./pages/Analytics";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
  <>
    

    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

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
        path="/analytics"
        element={<Analytics />}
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