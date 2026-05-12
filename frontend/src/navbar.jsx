import {
  LayoutDashboard,
  Brain,
  LineChart,
  LogOut,
  Activity,
  Clipboard,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="h-screen w-72 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <Activity size={28} className="text-blue-800" />
        <h1 className="text-xl font-semibold text-gray-800">NeuroPredict</h1>
      </div>

      <div className="flex flex-col gap-2 px-4">
        <button
          onClick={() => navigate("/dashboard")}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition
    ${
      location.pathname === "/dashboard"
        ? "bg-gray-100 text-black-600 font-medium"
        : "hover:bg-gray-100"
    }`}
        >
          <LayoutDashboard size={20} />
          Dashboard
        </button>

        <button
          onClick={() => navigate("/modeltraining")}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition
    ${
      location.pathname === "/modeltraining"
        ? "bg-gray-100 text-black-600 font-medium"
        : "hover:bg-gray-100"
    }`}
        >
          <Brain size={20} />
          Model Training
        </button>

        <button
          onClick={() => navigate("/prediction")}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition
    ${
      location.pathname === "/prediction"
        ? "bg-gray-100 text-black-600 font-medium"
        : "hover:bg-gray-100"
    }`}
        >
          <LineChart size={20} />
          Predictions
        </button>

        <button
          onClick={() => navigate("/historicaldata")}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition
    ${
      location.pathname === "/historicaldata"
        ? "bg-gray-100 text-black-600 font-medium"
        : "hover:bg-gray-100"
    }`}
        >
          <Clipboard size={20} />
          Prediction History
        </button>
      </div>

      <div className="mt-auto p-4">
        <button
          onClick={() => navigate("/logout")}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-lg hover:bg-red-200 text-red-500 transition"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
