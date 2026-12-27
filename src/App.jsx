
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { FarmProvider } from "./context/FarmContext";

import Home from "./pages/public/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import FarmerDashboard from "./pages/farmer/FarmerDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import FarmManagement from "./pages/farmer/FarmManagement";
import SoilIntelligence from "./pages/farmer/SoilIntelligence";

function App() {
  return (
    <FarmProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/farmer/dashboard"
            element={<FarmerDashboard />}
          />

          <Route
            path="/farmer/farm"
            element={<FarmManagement />}
          />

          <Route
            path="/farmer/soil"
            element={<SoilIntelligence />}
          />

          <Route
            path="/admin/dashboard"
            element={<AdminDashboard />}
          />
        </Routes>
      </BrowserRouter>
    </FarmProvider>
  );
}

export default App;
