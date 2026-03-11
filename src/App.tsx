import { BrowserRouter, Route, Routes } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Verify from "./pages/Verify";
import Dashboard from "./pages/Dashboard";
import ManufacturerDashboard from "./pages/dashboard/ManufacturerDashboard";
import WholesalerDashboard from "./pages/dashboard/WholesalerDashboard";
import ChemistDashboard from "./pages/dashboard/ChemistDashboard";
import NotFoundPage from "./pages/NotFoundPage";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/verify" element={<Verify />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/dashboard/manufacturer" element={<ManufacturerDashboard />} />
      <Route path="/dashboard/wholesaler" element={<WholesalerDashboard />} />
      <Route path="/dashboard/chemist" element={<ChemistDashboard />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </BrowserRouter>
);

export default App;
