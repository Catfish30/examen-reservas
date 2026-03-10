import { Routes, Route } from "react-router-dom";

import Inicio from "../pages/Inicio";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import PanelAdmin from "../pages/PanelAdmin";
import Historial from "../pages/Historial";
import Unauthorized from "../pages/Unauthorized";
import NotFound from "../pages/NotFound";

import ProtectedRoute from "./ProtectedRoute";

export const AppRouter = () => {

  return (

    <Routes>

      <Route path="/" element={<Inicio />} />

      <Route path="/login" element={<Login />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/historial"
        element={
          <ProtectedRoute>
            <Historial />
          </ProtectedRoute>
        }
      />

      <Route
        path="/panel-admin"
        element={
          <ProtectedRoute rol="admin">
            <PanelAdmin />
          </ProtectedRoute>
        }
      />

      <Route path="/unauthorized" element={<Unauthorized />} />

      <Route path="/not-found" element={<NotFound />} />

      <Route path="*" element={<NotFound />} />

    </Routes>

  );

};