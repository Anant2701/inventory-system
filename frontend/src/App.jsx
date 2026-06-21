import { Routes, Route } from "react-router-dom";
import LoginPage from "./LoginPage";
import LogoutPage from "./LogoutPage";
import Dashboard from "./dashboard";
import Prediction from "./predictions";
import Model from "./model";
import HistoricalData from "./HistoricalData";
import AppLayout from "./AppLayout";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/logout" element={<LogoutPage />} />

      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/products" element={<Prediction />} />
        <Route path="/customers" element={<Model />} />
        <Route path="/orders" element={<HistoricalData />} />
      </Route>
    </Routes>
  );
}

export default App;
