import { Routes, Route } from "react-router-dom";


import Dashboard from "./pages/AdminDashboard";

function AdminApp() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
    </Routes>
  );
}

export default AdminApp;
